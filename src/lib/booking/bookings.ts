import "server-only";

import { graphFetch, GraphError, isGraphConfigured } from "./graph";
import { intakeValueForQuestion } from "./intake";
import {
  durationToMinutes,
  epochToGraphUtc,
  graphUtcToEpoch,
  timeOfDayToMinutes,
  toIanaTimeZone,
  toWindowsTimeZone,
  zonedDate,
  zonedTimeToEpoch,
} from "./time";
import type {
  BookingConfig,
  BookingKind,
  BookingQuestion,
  BookingSlot,
  CreateBookingRequest,
  CreateBookingResponse,
} from "./types";

const CONFIG_TTL_MS = 5 * 60_000;
const MINUTE_MS = 60_000;
const DAY_MS = 1440 * MINUTE_MS;
/** Upper bound for one availability request; the calendar asks for one month at a time. */
export const MAX_AVAILABILITY_RANGE_DAYS = 42;

/* ---------- Graph payloads (only the fields we read) ---------- */

type Weekday = "sunday" | "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday";
const weekdays: Weekday[] = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

interface GraphWorkHours {
  day: Weekday;
  timeSlots: { startTime: string; endTime: string }[];
}

interface GraphSchedulingPolicy {
  timeSlotInterval: string;
  minimumLeadTime: string;
  maximumAdvance: string;
  generalAvailability?: {
    availabilityType: "bookWhenStaffAreFree" | "notBookable" | "customWeeklyHours" | string;
    businessHours: GraphWorkHours[];
  };
}

interface GraphBusiness {
  id: string;
  displayName: string;
  schedulingPolicy?: GraphSchedulingPolicy;
  bookingPageSettings?: { businessTimeZone?: string };
}

interface GraphService {
  id: string;
  displayName: string;
  defaultDuration: string;
  preBuffer: string;
  postBuffer: string;
  staffMemberIds: string[];
  isHiddenFromCustomers: boolean;
  isLocationOnline: boolean;
  schedulingPolicy?: GraphSchedulingPolicy | null;
  customQuestions?: { questionId: string; isRequired: boolean }[];
}

interface GraphStaffMember {
  id: string;
  role: string;
}

interface GraphCustomQuestion {
  id: string;
  displayName: string;
  answerInputType: "text" | "radioButton" | string;
  answerOptions: string[];
}

interface GraphStaffAvailability {
  staffId: string;
  availabilityItems: {
    status: "available" | "busy" | "slotsAvailable" | "outOfOffice" | string;
    startDateTime: { dateTime: string };
    endDateTime: { dateTime: string };
  }[];
}

interface GraphAppointment {
  startDateTime: { dateTime: string };
  endDateTime: { dateTime: string };
  joinWebUrl?: string | null;
}

/* ---------- Resolved business config ---------- */

interface ResolvedQuestion extends BookingQuestion {
  answerInputType: string;
  /** Options exactly as stored in Bookings (often with stray spaces); `options` holds trimmed copies. */
  rawOptions: string[];
}

interface ResolvedBooking {
  businessId: string;
  timeZone: string;
  service: GraphService;
  staffIds: string[];
  durationMinutes: number;
  preBufferMinutes: number;
  postBufferMinutes: number;
  intervalMinutes: number;
  leadMinutes: number;
  advanceMinutes: number;
  /** Weekly hours that cap staff availability, or null when staff hours alone decide. */
  weeklyHours: GraphWorkHours[] | null;
  bookable: boolean;
  questions: ResolvedQuestion[];
}

export class BookingUnavailableError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "BookingUnavailableError";
  }
}

/** Bookings mailbox per page. Kept server-side so it never ships to the browser. */
function businessIdFor(kind: BookingKind) {
  return kind === "demo" ? process.env.MS_DEMO_SERVICE_ID : process.env.MS_PARTNER_SERVICE_ID;
}

export function isBookingConfigured(kind: BookingKind) {
  return isGraphConfigured() && Boolean(businessIdFor(kind));
}

const configCache = new Map<BookingKind, { value: Promise<ResolvedBooking>; expiresAt: number }>();

function resolveBooking(kind: BookingKind): Promise<ResolvedBooking> {
  const cached = configCache.get(kind);
  if (cached && cached.expiresAt > Date.now()) return cached.value;

  const value = loadBooking(kind);
  configCache.set(kind, { value, expiresAt: Date.now() + CONFIG_TTL_MS });
  value.catch(() => configCache.delete(kind));
  return value;
}

async function loadBooking(kind: BookingKind): Promise<ResolvedBooking> {
  const businessId = businessIdFor(kind);
  if (!businessId) throw new GraphError(`No Bookings business configured for "${kind}"`, 500, "not_configured");

  const base = `/solutions/bookingBusinesses/${encodeURIComponent(businessId)}`;
  const [business, services, staff, questions] = await Promise.all([
    graphFetch<GraphBusiness>(base),
    graphFetch<{ value: GraphService[] }>(`${base}/services`),
    graphFetch<{ value: GraphStaffMember[] }>(`${base}/staffMembers`),
    graphFetch<{ value: GraphCustomQuestion[] }>(`${base}/customQuestions`),
  ]);

  const service = services.value.find((item) => !item.isHiddenFromCustomers) ?? services.value[0];
  if (!service) throw new GraphError(`Bookings business "${businessId}" has no services`, 500, "not_configured");

  const bookableStaff = staff.value.filter((member) => member.role !== "viewer" && member.role !== "guest");
  const staffIds = service.staffMemberIds.length
    ? service.staffMemberIds
    : bookableStaff.map((member) => member.id);

  const policy = service.schedulingPolicy ?? business.schedulingPolicy;
  const availabilityType = policy?.generalAvailability?.availabilityType ?? "bookWhenStaffAreFree";
  const questionsById = new Map(questions.value.map((question) => [question.id, question]));

  return {
    businessId,
    timeZone: toIanaTimeZone(business.bookingPageSettings?.businessTimeZone),
    service,
    staffIds,
    durationMinutes: durationToMinutes(service.defaultDuration) || 30,
    preBufferMinutes: durationToMinutes(service.preBuffer),
    postBufferMinutes: durationToMinutes(service.postBuffer),
    intervalMinutes: durationToMinutes(policy?.timeSlotInterval) || 30,
    leadMinutes: durationToMinutes(policy?.minimumLeadTime),
    advanceMinutes: durationToMinutes(policy?.maximumAdvance) || 365 * 1440,
    // Wall-clock hours in the Bookings business zone. The calendar shows them in Singapore time.
    weeklyHours: availabilityType === "customWeeklyHours" ? (policy?.generalAvailability?.businessHours ?? []) : null,
    bookable: availabilityType !== "notBookable" && staffIds.length > 0,
    questions: (service.customQuestions ?? []).flatMap(({ questionId, isRequired }) => {
      const question = questionsById.get(questionId);
      if (!question) return [];
      const isChoice = question.answerInputType === "radioButton" && question.answerOptions.length > 0;
      return [
        {
          id: question.id,
          label: question.displayName.trim(),
          type: isChoice ? "choice" : "text",
          options: isChoice ? question.answerOptions.map((option) => option.trim()) : [],
          required: isRequired,
          answerInputType: question.answerInputType,
          rawOptions: isChoice ? question.answerOptions : [],
        } satisfies ResolvedQuestion,
      ];
    }),
  };
}

export async function getBookingConfig(kind: BookingKind): Promise<BookingConfig> {
  const booking = await resolveBooking(kind);
  return {
    serviceName: booking.service.displayName,
    durationMinutes: booking.durationMinutes,
    bookableUntil: new Date(Date.now() + booking.advanceMinutes * MINUTE_MS).toISOString(),
    questions: booking.questions.map(({ id, label, type, options, required }) => ({ id, label, type, options, required })),
  };
}

/* ---------- Availability ---------- */

type Interval = [start: number, end: number];

function intersect(a: Interval[], b: Interval[]): Interval[] {
  const result: Interval[] = [];
  for (const [aStart, aEnd] of a) {
    for (const [bStart, bEnd] of b) {
      const start = Math.max(aStart, bStart);
      const end = Math.min(aEnd, bEnd);
      if (start < end) result.push([start, end]);
    }
  }
  return result;
}

/** Weekly wall-clock hours → absolute intervals, for every business-zone day touching the range. */
function weeklyHoursToIntervals(hours: GraphWorkHours[], timeZone: string, from: number, to: number): Interval[] {
  const byDay = new Map(hours.map((entry) => [entry.day, entry.timeSlots]));
  const intervals: Interval[] = [];
  for (let cursor = from - DAY_MS; cursor < to + DAY_MS; cursor += DAY_MS) {
    const date = zonedDate(cursor, timeZone);
    const weekday = weekdays[new Date(Date.UTC(date.year, date.month - 1, date.day)).getUTCDay()];
    for (const slot of byDay.get(weekday) ?? []) {
      intervals.push([
        zonedTimeToEpoch(date, timeOfDayToMinutes(slot.startTime), timeZone),
        zonedTimeToEpoch(date, timeOfDayToMinutes(slot.endTime, true), timeZone),
      ]);
    }
  }
  return intervals;
}

/** Free intervals per staff member. Graph already folds in each person's working hours and calendar. */
async function staffFreeIntervals(booking: ResolvedBooking, from: number, to: number) {
  const { value } = await graphFetch<{ value: GraphStaffAvailability[] }>(
    `/solutions/bookingBusinesses/${encodeURIComponent(booking.businessId)}/getStaffAvailability`,
    {
      method: "POST",
      body: {
        staffIds: booking.staffIds,
        startDateTime: epochToGraphUtc(from),
        endDateTime: epochToGraphUtc(to),
      },
    },
  );

  const weekly = booking.weeklyHours && weeklyHoursToIntervals(booking.weeklyHours, booking.timeZone, from, to);
  return new Map(
    value.map(({ staffId, availabilityItems }) => {
      const free: Interval[] = availabilityItems
        .filter((item) => item.status === "available")
        .map((item) => [graphUtcToEpoch(item.startDateTime), graphUtcToEpoch(item.endDateTime)]);
      return [staffId, weekly ? intersect(free, weekly) : free] as const;
    }),
  );
}

/** Slot starts on the policy interval, measured from midnight in the business zone. */
function candidateStarts(booking: ResolvedBooking, from: number, to: number) {
  const starts: number[] = [];
  for (let cursor = from - DAY_MS; cursor < to + DAY_MS; cursor += DAY_MS) {
    const date = zonedDate(cursor, booking.timeZone);
    for (let minutes = 0; minutes < 1440; minutes += booking.intervalMinutes) {
      const start = zonedTimeToEpoch(date, minutes, booking.timeZone);
      if (start >= from && start < to) starts.push(start);
    }
  }
  return [...new Set(starts)].sort((a, b) => a - b);
}

function freeStaffAt(booking: ResolvedBooking, freeByStaff: Map<string, Interval[]>, start: number) {
  const blockStart = start - booking.preBufferMinutes * MINUTE_MS;
  const blockEnd = start + (booking.durationMinutes + booking.postBufferMinutes) * MINUTE_MS;
  return booking.staffIds.find((staffId) =>
    (freeByStaff.get(staffId) ?? []).some(([freeStart, freeEnd]) => freeStart <= blockStart && blockEnd <= freeEnd),
  );
}

function bookableWindow(booking: ResolvedBooking, now = Date.now()): Interval {
  return [now + booking.leadMinutes * MINUTE_MS, now + booking.advanceMinutes * MINUTE_MS];
}

/** Appointments in the range. One booking makes that time taken, even if another staff member is free. */
async function bookedIntervals(booking: ResolvedBooking, from: number, to: number): Promise<Interval[]> {
  const intervals: Interval[] = [];
  let path: string | undefined =
    `/solutions/bookingBusinesses/${encodeURIComponent(booking.businessId)}/calendarView?start=${encodeURIComponent(new Date(from).toISOString())}&end=${encodeURIComponent(new Date(to).toISOString())}`;

  while (path) {
    const page: {
      value?: { startDateTime: { dateTime: string }; endDateTime: { dateTime: string } }[];
      "@odata.nextLink"?: string;
    } = await graphFetch(path);
    for (const item of page.value ?? []) {
      intervals.push([graphUtcToEpoch(item.startDateTime), graphUtcToEpoch(item.endDateTime)]);
    }
    const next = page["@odata.nextLink"];
    path = next ? `${new URL(next).pathname.replace(/^\/v1\.0/, "")}${new URL(next).search}` : undefined;
  }
  return intervals;
}

function overlaps(start: number, end: number, intervals: Interval[]) {
  return intervals.some(([takenStart, takenEnd]) => start < takenEnd && takenStart < end);
}

export async function getAvailableSlots(kind: BookingKind, from: number, to: number): Promise<BookingSlot[]> {
  const booking = await resolveBooking(kind);
  if (!booking.bookable) return [];

  const now = Date.now();
  const [earliest, latest] = bookableWindow(booking);
  const rangeEnd = Math.min(to, latest);
  // Booked times stay visible through the lead-time window. Open times still wait for it.
  const scanStart = Math.max(from, now);
  if (scanStart >= rangeEnd) return [];

  const duration = booking.durationMinutes * MINUTE_MS;
  const padding = (booking.preBufferMinutes + booking.durationMinutes + booking.postBufferMinutes) * MINUTE_MS;
  const openStart = Math.max(from, earliest);
  const [taken, freeByStaff] = await Promise.all([
    bookedIntervals(booking, scanStart, rangeEnd),
    openStart < rangeEnd ? staffFreeIntervals(booking, openStart - padding, rangeEnd + padding) : Promise.resolve(new Map<string, Interval[]>()),
  ]);
  const hours = booking.weeklyHours
    ? weeklyHoursToIntervals(booking.weeklyHours, booking.timeZone, scanStart, rangeEnd)
    : null;

  return candidateStarts(booking, scanStart, rangeEnd).flatMap((start) => {
    const end = start + duration;
    if (hours && !hours.some(([hourStart, hourEnd]) => hourStart <= start && end <= hourEnd)) return [];
    if (overlaps(start, end, taken)) return [{ start: new Date(start).toISOString(), booked: true }];
    if (start < earliest || !freeStaffAt(booking, freeByStaff, start)) return [];
    return [{ start: new Date(start).toISOString() }];
  });
}

/* ---------- Appointments ---------- */

export async function createAppointment(
  kind: BookingKind,
  request: Required<Pick<CreateBookingRequest, "start" | "name" | "email">> & CreateBookingRequest,
): Promise<CreateBookingResponse> {
  const booking = await resolveBooking(kind);
  const start = Date.parse(request.start);
  const end = start + booking.durationMinutes * MINUTE_MS;

  const [earliest, latest] = bookableWindow(booking);
  if (!booking.bookable || start < earliest || start > latest) {
    throw new BookingUnavailableError("That time is outside the booking window.");
  }

  const padding = (booking.preBufferMinutes + booking.durationMinutes + booking.postBufferMinutes) * MINUTE_MS;
  const [freeByStaff, taken] = await Promise.all([
    staffFreeIntervals(booking, start - padding, end + padding),
    bookedIntervals(booking, start, end),
  ]);
  const staffId = freeStaffAt(booking, freeByStaff, start);
  if (!staffId || overlaps(start, end, taken) || !candidateStarts(booking, start, start + 1).includes(start)) {
    throw new BookingUnavailableError("That time was just taken. Please pick another slot.");
  }

  const answers = request.answers ?? {};
  const customerTimeZone = toWindowsTimeZone(request.timeZone) ?? toWindowsTimeZone(booking.timeZone) ?? "UTC";

  const appointment = await graphFetch<GraphAppointment>(
    `/solutions/bookingBusinesses/${encodeURIComponent(booking.businessId)}/appointments`,
    {
      method: "POST",
      body: {
        serviceId: booking.service.id,
        serviceName: booking.service.displayName,
        staffMemberIds: [staffId],
        startDateTime: epochToGraphUtc(start),
        endDateTime: epochToGraphUtc(end),
        preBuffer: booking.service.preBuffer,
        postBuffer: booking.service.postBuffer,
        isLocationOnline: booking.service.isLocationOnline,
        optOutOfCustomerEmail: false,
        customerTimeZone,
        customerNotes: request.notes ?? "",
        maximumAttendeesCount: 1,
        filledAttendeesCount: 1,
        customers: [
          {
            "@odata.type": "#microsoft.graph.bookingCustomerInformation",
            name: request.name,
            emailAddress: request.email,
            phone: request.phone ?? "",
            notes: request.notes ?? "",
            timeZone: customerTimeZone,
            customQuestionAnswers: booking.questions.flatMap((question) => {
              const submitted = answers[question.id]?.trim() || intakeValueForQuestion(question.label, answers);
              if (!submitted) return [];
              const choiceIndex = question.type === "choice" ? question.options.indexOf(submitted) : -1;
              if (question.type === "choice" && choiceIndex === -1) return [];
              const answer = choiceIndex === -1 ? submitted : (question.rawOptions[choiceIndex] ?? submitted);
              return [
                {
                  questionId: question.id,
                  question: question.label,
                  answerInputType: question.answerInputType,
                  answerOptions: question.rawOptions,
                  isRequired: question.required,
                  answer,
                  selectedOptions: question.type === "choice" ? [answer] : [],
                },
              ];
            }),
          },
        ],
      },
    },
  );

  return {
    start: new Date(graphUtcToEpoch(appointment.startDateTime)).toISOString(),
    end: new Date(graphUtcToEpoch(appointment.endDateTime)).toISOString(),
    joinWebUrl: appointment.joinWebUrl ?? null,
  };
}

/** Validates a request body against the live question list. Returns field → problem. */
export async function validateAnswers(kind: BookingKind, answers: Record<string, string>) {
  const booking = await resolveBooking(kind);
  const problems: Record<string, string> = {};
  for (const question of booking.questions) {
    const answer = answers[question.id]?.trim() ?? "";
    if (question.required && !answer) problems[question.id] = "required";
    else if (answer && question.type === "choice" && !question.options.includes(answer)) problems[question.id] = "invalid";
    else if (answer.length > 1000) problems[question.id] = "too_long";
  }
  return problems;
}
