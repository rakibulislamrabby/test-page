"use client";

import { ArrowLeft, ArrowRight, CalendarCheck, ChevronLeft, ChevronRight, Loader2, Video } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { FieldSelect } from "@/components/booking/FieldSelect";
import { IntakeForm, type IntakeStrings } from "@/components/booking/IntakeForm";
import { isValidPersonName, isValidPhone } from "@/lib/booking/intake";
import { useTurnstile } from "@/lib/booking/turnstile-client";
import type {
  AvailabilityResponse,
  BookingConfig,
  BookingErrorResponse,
  BookingKind,
  BookingQuestion,
  CreateBookingResponse,
  VerifyHumanResponse,
} from "@/lib/booking/types";

/** Times are shown in Singapore time to match the page copy. Singapore has no DST. */
const DISPLAY_TIME_ZONE = "Asia/Singapore";
const DISPLAY_UTC_OFFSET_HOURS = 8;
const API_BASE =
  process.env.NEXT_PUBLIC_BOOKING_API_BASE?.replace(/\/$/, "") ||
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/api/booking`;
const API_ABSOLUTE = /^https?:\/\//i.test(API_BASE);

export interface BookingSchedulerStrings {
  timeZoneShort: string;
  loading: string;
  prevMonth: string;
  nextMonth: string;
  noSlotsMonth: string;
  noSlotsDay: string;
  booked: string;
  pickDay: string;
  /** `{when}` is replaced with the selected date and time. */
  confirm: string;
  detailsTitle: string;
  selectOption: string;
  answerPlaceholder: string;
  moreTitle: string;
  /** `{current}` and `{total}` are replaced with page numbers. */
  stepOf: string;
  next: string;
  back: string;
  changeTime: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
  optional: string;
  required: string;
  invalidEmail: string;
  invalidPhone: string;
  invalidName: string;
  invalidCompany: string;
  invalidJobTitle: string;
  invalidField: string;
  submit: string;
  submitting: string;
  doneTitle: string;
  /** `{email}` is replaced with the visitor's email. */
  doneBody: string;
  joinTeams: string;
  loadError: string;
  submitError: string;
  slotTaken: string;
  retry: string;
  /** Shown when the booking API cannot be reached. */
  maintenance: string;
  verifying: string;
  captchaHint: string;
  captchaFailed: string;
}

interface BookingSchedulerProps {
  kind: BookingKind;
  layout: "stacked" | "split";
  locale: string;
  strings: BookingSchedulerStrings;
  /** Copy for the demo intake. Unused by the partner scheduler. */
  intake: IntakeStrings;
}

type Month = { year: number; month: number };
type Status = "loading" | "ready" | "error";
type FieldErrors = Record<string, string>;

const dayKeyFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: DISPLAY_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function dayKey(instant: string | number) {
  return dayKeyFormatter.format(new Date(instant));
}

function monthKey({ year, month }: Month) {
  return `${year}-${String(month).padStart(2, "0")}`;
}

function shiftMonth({ year, month }: Month, delta: number): Month {
  const index = year * 12 + (month - 1) + delta;
  return { year: Math.floor(index / 12), month: (index % 12) + 1 };
}

function monthRange({ year, month }: Month) {
  return {
    from: new Date(Date.UTC(year, month - 1, 1, -DISPLAY_UTC_OFFSET_HOURS)).toISOString(),
    to: new Date(Date.UTC(year, month, 1, -DISPLAY_UTC_OFFSET_HOURS)).toISOString(),
  };
}

function currentMonth(): Month {
  const [year, month] = dayKey(Date.now()).split("-").map(Number);
  return { year, month };
}

function fill(template: string, values: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    ...(API_ABSOLUTE ? { credentials: "include" as const } : {}),
  });
  const body = (await response.json().catch(() => null)) as (T & Partial<BookingErrorResponse>) | null;
  if (!response.ok) {
    throw Object.assign(new Error(body?.message ?? `Request failed (${response.status})`), {
      code: body?.error,
      fields: body?.fields,
    });
  }
  return body as T;
}

export function BookingScheduler({ kind, layout, locale, strings, intake }: BookingSchedulerProps) {
  const [configResult, setConfigResult] = useState<{ attempt: number; config: BookingConfig | null } | null>(null);
  const [month, setMonth] = useState<Month>(currentMonth);
  /** Month key → slots, or `null` when that month failed to load. */
  const [slotsByMonth, setSlotsByMonth] = useState<Record<string, { start: string; booked: boolean }[] | null>>({});
  const hasAutoAdvanced = useRef(false);
  const [chosenDay, setChosenDay] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [step, setStep] = useState<"pick" | "details" | "done">("pick");
  const [attempt, setAttempt] = useState(0);
  const [booked, setBooked] = useState<{ result: CreateBookingResponse; email: string } | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [humanPass, setHumanPass] = useState<string | null>(null);
  const {
    containerRef: turnstileRef,
    getToken: getTurnstileToken,
    retry: retryTurnstile,
    solved: turnstileSolved,
    failed: turnstileFailed,
    enabled: turnstileEnabled,
  } = useTurnstile(locale);
  /** Height of the calendar step, so the form and confirmation steps don't resize the card. */
  const [pickHeight, setPickHeight] = useState<number>();
  const measurePick = useCallback((node: HTMLDivElement | null) => {
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => setPickHeight(Math.round(entry.borderBoxSize[0].blockSize)));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const formatters = useMemo(() => {
    // Singapore English gives the design's "Tue, 6 Oct" order.
    const dateLocale = locale === "en" ? "en-SG" : locale;
    return {
      month: new Intl.DateTimeFormat(dateLocale, { timeZone: DISPLAY_TIME_ZONE, month: "long", year: "numeric" }),
      weekday: new Intl.DateTimeFormat(dateLocale, { timeZone: "UTC", weekday: "narrow" }),
      day: new Intl.DateTimeFormat(dateLocale, {
        timeZone: DISPLAY_TIME_ZONE,
        weekday: "short",
        day: "numeric",
        month: "short",
      }),
      time: new Intl.DateTimeFormat(dateLocale, {
        timeZone: DISPLAY_TIME_ZONE,
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      }),
    };
  }, [locale]);

  useEffect(() => {
    let cancelled = false;
    fetchJson<BookingConfig>(`/${kind}/config/`)
      .then((config) => !cancelled && setConfigResult({ attempt, config }))
      .catch(() => !cancelled && setConfigResult({ attempt, config: null }));
    return () => {
      cancelled = true;
    };
  }, [kind, attempt]);

  const configStatus: Status =
    configResult?.attempt !== attempt ? "loading" : configResult.config ? "ready" : "error";
  const config = configResult?.config ?? null;

  const key = monthKey(month);
  const monthSlots = slotsByMonth[key];
  const monthStatus: Status = monthSlots === undefined ? "loading" : monthSlots ? "ready" : "error";

  useEffect(() => {
    if (configStatus !== "ready" || monthSlots !== undefined) return;
    let cancelled = false;
    const { from, to } = monthRange(month);
    fetchJson<AvailabilityResponse>(`/${kind}/availability/?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`)
      .then(({ slots }) => {
        if (cancelled) return;
        setSlotsByMonth((current) => ({
          ...current,
          [key]: slots.map((slot) => ({ start: slot.start, booked: slot.booked === true })),
        }));
        // The first visit lands on the next month when this one is fully booked.
        if (!hasAutoAdvanced.current && !slots.length) setMonth((current) => shiftMonth(current, 1));
        hasAutoAdvanced.current = true;
      })
      .catch(() => !cancelled && setSlotsByMonth((current) => ({ ...current, [key]: null })));
    return () => {
      cancelled = true;
    };
  }, [configStatus, kind, key, month, monthSlots]);

  const slotsByDay = useMemo(() => {
    const grouped = new Map<string, { start: string; booked: boolean }[]>();
    for (const slot of monthSlots ?? []) {
      const day = dayKey(slot.start);
      grouped.set(day, [...(grouped.get(day) ?? []), slot]);
    }
    return grouped;
  }, [monthSlots]);

  const selectedDay =
    chosenDay && slotsByDay.has(chosenDay) ? chosenDay : (slotsByDay.keys().next().value ?? null);
  const daySlots = selectedDay ? (slotsByDay.get(selectedDay) ?? []) : [];
  const lastBookableMonth = config ? dayKey(config.bookableUntil).slice(0, 7) : key;
  const canGoBack = key > monthKey(currentMonth());
  const canGoForward = key < lastBookableMonth;

  const describe = useCallback(
    (start: string) =>
      `${formatters.day.format(new Date(start))} · ${formatters.time.format(new Date(start))} ${strings.timeZoneShort}`,
    [formatters, strings.timeZoneShort],
  );

  const confirmSlot = async () => {
    if (!selectedSlot || verifying) return;
    setNotice(null);
    setVerifying(true);
    try {
      const token = await getTurnstileToken();
      const { pass } = await fetchJson<VerifyHumanResponse>(`/${kind}/verify/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, start: selectedSlot }),
      });
      setHumanPass(pass);
      setStep("details");
    } catch (error) {
      const { code, message } = error as Error & { code?: string };
      setNotice(code === "rate_limited" ? message : strings.captchaFailed);
    } finally {
      setVerifying(false);
    }
  };

  const goToMonth = (delta: number) => {
    setMonth((current) => shiftMonth(current, delta));
    setChosenDay(null);
    setSelectedSlot(null);
  };

  if (configStatus === "loading") {
    return (
      <div className={`v2-sched v2-sched--${layout} is-loading`} aria-busy="true" aria-live="polite">
        <div className="v2-sched__loading">
          <Loader2 className="v2-sched__spinner" size={22} strokeWidth={2} aria-hidden="true" />
          <p className="v2-sched__status">{strings.loading}</p>
        </div>
      </div>
    );
  }

  if (configStatus === "error" || !config) {
    return <SchedulerError layout={layout} strings={strings} onRetry={() => setAttempt((value) => value + 1)} />;
  }

  const onVerifyExpired = () => {
    setHumanPass(null);
    setNotice(strings.captchaFailed);
    setStep("pick");
  };

  if (step === "details" && selectedSlot && humanPass && kind === "demo") {
    return (
      <IntakeForm
        kind={kind}
        layout={layout}
        locale={locale}
        start={selectedSlot}
        when={describe(selectedSlot)}
        humanPass={humanPass}
        strings={strings}
        intake={intake}
        minHeight={pickHeight}
        onBack={() => setStep("pick")}
        onVerifyExpired={onVerifyExpired}
        onSlotTaken={() => {
          setSlotsByMonth((current) => {
            const next = { ...current };
            delete next[key];
            return next;
          });
          setSelectedSlot(null);
          setNotice(strings.slotTaken);
          setStep("pick");
        }}
        onDone={(result, email) => {
          setBooked({ result, email });
          setStep("done");
        }}
      />
    );
  }

  if (step === "details" && selectedSlot && humanPass) {
    return (
      <DetailsForm
        kind={kind}
        layout={layout}
        start={selectedSlot}
        when={describe(selectedSlot)}
        humanPass={humanPass}
        questions={config.questions}
        strings={strings}
        minHeight={pickHeight}
        onBack={() => setStep("pick")}
        onVerifyExpired={onVerifyExpired}
        onSlotTaken={() => {
          setSlotsByMonth((current) => {
            const next = { ...current };
            delete next[key];
            return next;
          });
          setSelectedSlot(null);
          setNotice(strings.slotTaken);
          setStep("pick");
        }}
        onDone={(result, email) => {
          setBooked({ result, email });
          setStep("done");
        }}
      />
    );
  }

  if (step === "done" && booked) {
    const doneStrings =
      kind === "demo" ? { ...strings, doneTitle: intake.thanksTitle, doneBody: intake.thanks } : strings;
    return (
      <Confirmation
        layout={layout}
        when={describe(booked.result.start)}
        email={booked.email}
        joinWebUrl={kind === "demo" ? null : booked.result.joinWebUrl}
        strings={doneStrings}
        minHeight={pickHeight}
      />
    );
  }

  const weekdayLabels = Array.from({ length: 7 }, (_, index) =>
    // 2024-01-01 was a Monday.
    formatters.weekday.format(new Date(Date.UTC(2024, 0, 1 + index))),
  );
  const daysInMonth = new Date(Date.UTC(month.year, month.month, 0)).getUTCDate();
  const leadingBlanks = (new Date(Date.UTC(month.year, month.month - 1, 1)).getUTCDay() + 6) % 7;

  return (
    <div ref={measurePick} className={`v2-sched v2-sched--${layout}`}>
      <div className="v2-sched__picker">
        <div className="v2-sched__cal">
          <div className="v2-sched__cal-head">
            <h3 aria-live="polite">{formatters.month.format(new Date(Date.UTC(month.year, month.month - 1, 15)))}</h3>
            <div className="v2-sched__nav">
              <button type="button" onClick={() => goToMonth(-1)} disabled={!canGoBack} aria-label={strings.prevMonth}>
                <ChevronLeft size={16} strokeWidth={2} aria-hidden="true" />
              </button>
              <button type="button" onClick={() => goToMonth(1)} disabled={!canGoForward} aria-label={strings.nextMonth}>
                <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="v2-sched__grid" role="grid" aria-busy={monthStatus === "loading"}>
            {weekdayLabels.map((label, index) => (
              <span key={index} className="v2-sched__dow" role="columnheader">
                {label}
              </span>
            ))}
            {Array.from({ length: leadingBlanks }, (_, index) => (
              <span key={`blank-${index}`} aria-hidden="true" />
            ))}
            {Array.from({ length: daysInMonth }, (_, index) => {
              const day = `${key}-${String(index + 1).padStart(2, "0")}`;
              const available = slotsByDay.has(day);
              const selected = day === selectedDay;
              return (
                <button
                  key={day}
                  type="button"
                  className={`v2-sched__day${available ? " is-open" : ""}${selected ? " is-selected" : ""}`}
                  disabled={!available}
                  aria-pressed={selected}
                  aria-label={formatters.day.format(new Date(Date.UTC(month.year, month.month - 1, index + 1, 4)))}
                  onClick={() => {
                    setChosenDay(day);
                    setSelectedSlot(null);
                  }}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>

          {monthStatus === "ready" && !slotsByDay.size ? (
            <p className="v2-sched__empty">{strings.noSlotsMonth}</p>
          ) : null}
          {monthStatus === "error" ? (
            <p className="v2-sched__empty">
              {strings.loadError}{" "}
              <button
                type="button"
                className="v2-sched__link"
                onClick={() =>
                  setSlotsByMonth((current) => {
                    const next = { ...current };
                    delete next[key];
                    return next;
                  })
                }
              >
                {strings.retry}
              </button>
            </p>
          ) : null}
        </div>

        <div className="v2-sched__times">
          {layout === "split" ? (
            <p className="v2-sched__times-head">
              {selectedDay
                ? formatters.day.format(new Date(daySlots[0]?.start ?? `${selectedDay}T04:00:00Z`))
                : strings.pickDay}
            </p>
          ) : null}
          {monthStatus === "loading" ? (
            <div className="v2-sched__slots is-loading" aria-hidden="true">
              {Array.from({ length: layout === "split" ? 6 : 5 }, (_, index) => (
                <span key={index} className="v2-sched__slot-skeleton" />
              ))}
            </div>
          ) : daySlots.length ? (
            <div className="v2-sched__slots" role="listbox" aria-label={selectedDay ?? undefined}>
              {daySlots.map((slot) => (
                <button
                  key={slot.start}
                  type="button"
                  role="option"
                  aria-selected={slot.start === selectedSlot}
                  aria-disabled={slot.booked}
                  disabled={slot.booked}
                  className={`v2-sched__slot${slot.booked ? " is-booked" : ""}${slot.start === selectedSlot ? " is-selected" : ""}`}
                  onClick={() => setSelectedSlot(slot.start)}
                >
                  <span>{formatters.time.format(new Date(slot.start))}</span>
                  {slot.booked ? <span className="v2-sched__slot-state">{strings.booked}</span> : null}
                </button>
              ))}
            </div>
          ) : slotsByDay.size ? (
            <p className="v2-sched__hint">{selectedDay ? strings.noSlotsDay : strings.pickDay}</p>
          ) : null}
        </div>
      </div>

      {notice ? (
        <p className="v2-sched__form-error" role="alert">
          {notice}
        </p>
      ) : null}

      {/* Captcha only after day + time. The token is checked on the server before the form opens. */}
      {selectedSlot && turnstileEnabled ? (
        <div key={selectedSlot} className="v2-sched__captcha">
          <div ref={turnstileRef} />
          <p id={`${kind}-captcha-status`} className="v2-sched__captcha-status">
            {turnstileFailed ? strings.captchaFailed : turnstileSolved ? null : strings.captchaHint}
          </p>
          {turnstileFailed ? (
            <button type="button" className="v2-sched__captcha-retry" onClick={retryTurnstile}>
              {strings.retry}
            </button>
          ) : null}
        </div>
      ) : null}

      <button
        type="button"
        className="v2-sched__confirm"
        disabled={!selectedSlot || verifying || (turnstileEnabled && !turnstileSolved)}
        aria-busy={verifying}
        aria-describedby={
          selectedSlot && turnstileEnabled && !turnstileSolved ? `${kind}-captcha-status` : undefined
        }
        onClick={confirmSlot}
      >
        <span>
          {verifying
            ? strings.verifying
            : selectedSlot
              ? fill(strings.confirm, { when: describe(selectedSlot) })
              : strings.pickDay}
        </span>
        {verifying ? (
          <Loader2 className="v2-sched__spinner" size={16} strokeWidth={2} aria-hidden="true" />
        ) : (
          <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}

function Confirmation({
  layout,
  when,
  email,
  joinWebUrl,
  strings,
  minHeight,
}: {
  layout: string;
  when: string;
  email: string;
  joinWebUrl: string | null;
  strings: BookingSchedulerStrings;
  minHeight?: number;
}) {
  return (
    <div
      className={`v2-sched v2-sched--${layout} is-done`}
      style={minHeight ? { minHeight } : undefined}
      role="status"
    >
      <span className="v2-sched__done-icon">
        <CalendarCheck size={26} strokeWidth={1.75} aria-hidden="true" />
      </span>
      <h3>{strings.doneTitle}</h3>
      <p className="v2-sched__done-when">{when}</p>
      <p className="v2-sched__done-body">{fill(strings.doneBody, { email })}</p>
      {joinWebUrl ? (
        <a className="v2-sched__confirm" href={joinWebUrl} target="_blank" rel="noopener noreferrer">
          <Video size={16} strokeWidth={1.75} aria-hidden="true" />
          <span>{strings.joinTeams}</span>
        </a>
      ) : null}
    </div>
  );
}

function SchedulerError({
  layout,
  strings,
  onRetry,
}: {
  layout: string;
  strings: BookingSchedulerStrings;
  onRetry: () => void;
}) {
  return (
    <div className={`v2-sched v2-sched--${layout} is-error`} role="alert">
      <p className="v2-sched__status">{strings.maintenance}</p>
      <div className="v2-sched__actions">
        <button type="button" className="v2-sched__secondary" onClick={onRetry}>
          {strings.retry}
        </button>
      </div>
    </div>
  );
}

type ContactField = "name" | "email" | "phone" | "notes";

/** Roughly how many single-line inputs fit in the space of the calendar view. */
const PAGE_BUDGET = 4;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Contact fields first, then custom questions and notes packed into pages of similar height. */
function paginate(questions: BookingQuestion[]): string[][] {
  const pages: string[][] = [["name", "email", "phone"]];
  let page: string[] = [];
  let used = 0;
  const items = [
    ...questions.map((question) => ({ id: question.id, weight: 1 })),
    { id: "notes", weight: 2 },
  ];
  for (const item of items) {
    if (page.length && used + item.weight > PAGE_BUDGET) {
      pages.push(page);
      page = [];
      used = 0;
    }
    page.push(item.id);
    used += item.weight;
  }
  pages.push(page);
  return pages;
}

function DetailsForm({
  kind,
  layout,
  start,
  when,
  humanPass,
  questions,
  strings,
  minHeight,
  onBack,
  onVerifyExpired,
  onSlotTaken,
  onDone,
}: {
  kind: BookingKind;
  layout: string;
  start: string;
  when: string;
  humanPass: string;
  questions: BookingQuestion[];
  strings: BookingSchedulerStrings;
  minHeight?: number;
  onBack: () => void;
  onVerifyExpired: () => void;
  onSlotTaken: () => void;
  onDone: (result: CreateBookingResponse, email: string) => void;
}) {
  const [page, setPage] = useState(0);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const pages = useMemo(() => paginate(questions), [questions]);
  const questionsById = useMemo(() => new Map(questions.map((question) => [question.id, question])), [questions]);
  const isLastPage = page === pages.length - 1;

  useEffect(() => {
    formRef.current
      ?.querySelector<HTMLElement>(`[data-page="${page}"] :is(input, select, textarea)`)
      ?.focus({ preventScroll: true });
  }, [page]);

  const errorText = (id: string) => {
    const code = errors[id];
    if (!code) return null;
    if (code === "required") return strings.required;
    if (id === "email") return strings.invalidEmail;
    if (id === "phone") return strings.invalidPhone;
    if (id === "name") return strings.invalidName;
    return strings.invalidField;
  };

  function readForm() {
    const data = new FormData(formRef.current ?? undefined);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    return {
      start,
      name: value("name"),
      email: value("email"),
      phone: value("phone"),
      notes: value("notes"),
      website: value("website"),
      humanPass,
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      answers: Object.fromEntries(questions.map((question) => [question.id, value(`q-${question.id}`)])),
    };
  }

  function validate(ids: string[], payload: ReturnType<typeof readForm>) {
    const found: FieldErrors = {};
    for (const id of ids) {
      if (id === "name") {
        if (!payload.name) found.name = "required";
        else if (!isValidPersonName(payload.name)) found.name = "invalid";
      } else if (id === "email") {
        if (!payload.email) found.email = "required";
        else if (!EMAIL_RE.test(payload.email)) found.email = "invalid";
      } else if (id === "phone" && payload.phone && !isValidPhone(payload.phone)) found.phone = "invalid";
      else if (questionsById.get(id)?.required && !payload.answers[id]) found[id] = "required";
    }
    return found;
  }

  function showErrors(found: FieldErrors) {
    setErrors(found);
    const firstPage = pages.findIndex((ids) => ids.some((id) => found[id]));
    if (firstPage >= 0) setPage(firstPage);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    const payload = readForm();
    setFormError(null);

    if (!isLastPage) {
      const found = validate(pages[page], payload);
      setErrors(found);
      if (!Object.keys(found).length) setPage(page + 1);
      return;
    }

    const found = validate(pages.flat(), payload);
    if (Object.keys(found).length) {
      showErrors(found);
      return;
    }
    setErrors({});

    setSubmitting(true);
    try {
      const result = await fetchJson<CreateBookingResponse>(`/${kind}/appointments/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      onDone(result, payload.email);
    } catch (error) {
      const { code, fields, message } = error as Error & { code?: string; fields?: FieldErrors };
      if (code === "slot_unavailable") {
        onSlotTaken();
        return;
      }
      if (code === "captcha_failed") {
        onVerifyExpired();
        return;
      }
      if (fields) showErrors(fields);
      setFormError(code === "invalid_request" || code === "rate_limited" ? message : strings.submitError);
    } finally {
      setSubmitting(false);
    }
  }

  const labelText = (text: string, required: boolean) => (
    <span>
      {text}
      {required ? <b aria-hidden="true"> *</b> : <em> {strings.optional}</em>}
    </span>
  );

  const contactField = (name: ContactField) => {
    const id = `${kind}-${name}`;
    const message = errorText(name);
    const required = name === "name" || name === "email";
    const Control = name === "notes" ? "textarea" : "input";
    const inputType = { name: "text", email: "email", phone: "tel", notes: undefined }[name];
    const autoComplete = { name: "name", email: "email", phone: "tel", notes: undefined }[name];
    return (
      <label key={name} className={`v2-sched__field${name === "notes" ? " is-wide" : ""}`} htmlFor={id}>
        {labelText(strings[name], required)}
        <Control
          id={id}
          name={name}
          type={inputType}
          autoComplete={autoComplete}
          required={required}
          maxLength={name === "notes" ? 2000 : 254}
          aria-invalid={Boolean(message)}
          aria-describedby={message ? `${id}-error` : undefined}
          rows={Control === "textarea" ? 4 : undefined}
        />
        {message ? (
          <small id={`${id}-error`} className="v2-sched__error">
            {message}
          </small>
        ) : null}
      </label>
    );
  };

  const questionField = (question: BookingQuestion) => {
    const id = `${kind}-q-${question.id}`;
    const message = errorText(question.id);

    const error = message ? (
      <small id={`${id}-error`} className="v2-sched__error">
        {message}
      </small>
    ) : null;

    if (question.type === "choice") {
      return (
        <div key={question.id} className="v2-sched__field">
          <label htmlFor={id}>{labelText(question.label, question.required)}</label>
          <FieldSelect
            id={id}
            name={`q-${question.id}`}
            options={question.options.map((option) => ({ value: option, label: option }))}
            placeholder={strings.selectOption}
            required={question.required}
            invalid={Boolean(message)}
            describedBy={message ? `${id}-error` : undefined}
          />
          {error}
        </div>
      );
    }

    return (
      <label key={question.id} className="v2-sched__field" htmlFor={id}>
        {labelText(question.label, question.required)}
        <input
          id={id}
          name={`q-${question.id}`}
          type="text"
          maxLength={1000}
          placeholder={strings.answerPlaceholder}
          required={question.required}
          aria-invalid={Boolean(message)}
          aria-describedby={message ? `${id}-error` : undefined}
        />
        {error}
      </label>
    );
  };

  return (
    <form
      ref={formRef}
      className={`v2-sched v2-sched--${layout} is-details`}
      style={minHeight ? { minHeight } : undefined}
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="v2-sched__summary">
        <CalendarCheck size={18} strokeWidth={1.75} aria-hidden="true" />
        <strong>{when}</strong>
        <button type="button" className="v2-sched__link" onClick={onBack}>
          <ArrowLeft size={14} strokeWidth={2} aria-hidden="true" />
          {strings.changeTime}
        </button>
      </div>

      <div className="v2-sched__form-head">
        <h3 className="v2-sched__form-title">{page === 0 ? strings.detailsTitle : strings.moreTitle}</h3>
        {pages.length > 1 ? (
          <span className="v2-sched__step" aria-live="polite">
            {fill(strings.stepOf, { current: String(page + 1), total: String(pages.length) })}
          </span>
        ) : null}
      </div>
      {pages.length > 1 ? (
        <div className="v2-sched__progress" aria-hidden="true">
          <span style={{ width: `${((page + 1) / pages.length) * 100}%` }} />
        </div>
      ) : null}

      {/* Every page stays mounted so values survive Back / Next and submit with the form. */}
      {pages.map((ids, index) => (
        <div key={index} className="v2-sched__fields" data-page={index} hidden={index !== page}>
          {ids.map((id) => {
            const question = questionsById.get(id);
            return question ? questionField(question) : contactField(id as ContactField);
          })}
        </div>
      ))}

      <label className="v2-sched__trap" aria-hidden="true">
        Website
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </label>

      <div className="v2-sched__form-foot">
        {formError ? (
          <p className="v2-sched__form-error" role="alert">
            {formError}
          </p>
        ) : null}
        <div className="v2-sched__form-actions">
          {page > 0 ? (
            <button type="button" className="v2-sched__secondary" onClick={() => setPage(page - 1)}>
              <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
              {strings.back}
            </button>
          ) : null}
          <button type="submit" className="v2-sched__confirm" disabled={submitting}>
            <span>{isLastPage ? (submitting ? strings.submitting : strings.submit) : strings.next}</span>
            <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </form>
  );
}
