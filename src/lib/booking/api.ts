import { createAppointment, getAvailableSlots, getBookingConfig, isBookingConfigured, MAX_AVAILABILITY_RANGE_DAYS, validateAnswers } from "@/lib/booking/bookings";
import {
  bookingCooldownMessage,
  handleBookingError,
  isBookingCooldownActive,
  isRateLimited,
  isSameOrigin,
  jsonError,
  jsonOk,
  markBookingSuccess,
} from "@/lib/booking/http";
import { formatIntakeNotes, intakeFieldErrors } from "@/lib/booking/intake";
import { isTurnstileEnabled, issueHumanPass, isValidHumanPass, verifyTurnstileToken } from "@/lib/booking/turnstile";
import { isBookingKind, type AvailabilityResponse, type CreateBookingRequest, type VerifyHumanResponse } from "@/lib/booking/types";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function handleBookingConfigGet(_request: Request, kind: string) {
  if (!isBookingKind(kind)) return jsonError(404, "invalid_request", "Unknown booking page.");
  if (!isBookingConfigured(kind)) return jsonError(503, "not_configured", "Online booking is not available right now.");

  try {
    return jsonOk(await getBookingConfig(kind));
  } catch (error) {
    return handleBookingError(error);
  }
}

/** `GET ?from=<ISO>&to=<ISO>` → open slot starts in that range. */
export async function handleBookingAvailabilityGet(request: Request, kind: string) {
  if (!isBookingKind(kind)) return jsonError(404, "invalid_request", "Unknown booking page.");
  if (!isBookingConfigured(kind)) return jsonError(503, "not_configured", "Online booking is not available right now.");
  if (isRateLimited(request, "availability", 60, 60_000)) {
    return jsonError(429, "rate_limited", "Too many requests. Please wait a moment.");
  }

  const searchParams = new URL(request.url).searchParams;
  const from = Date.parse(searchParams.get("from") ?? "");
  const to = Date.parse(searchParams.get("to") ?? "");
  if (Number.isNaN(from) || Number.isNaN(to) || to <= from) {
    return jsonError(400, "invalid_request", "`from` and `to` must be ISO dates with `from` before `to`.");
  }
  if (to - from > MAX_AVAILABILITY_RANGE_DAYS * 86_400_000) {
    return jsonError(400, "invalid_request", `Ranges are limited to ${MAX_AVAILABILITY_RANGE_DAYS} days.`);
  }

  try {
    return jsonOk({ slots: await getAvailableSlots(kind, from, to) } satisfies AvailabilityResponse);
  } catch (error) {
    return handleBookingError(error);
  }
}

/** `POST { token, start }` → a signed pass the appointments endpoint accepts for that slot. */
export async function handleBookingVerifyPost(request: Request, kind: string) {
  if (!isBookingKind(kind)) return jsonError(404, "invalid_request", "Unknown booking page.");
  if (!isSameOrigin(request)) return jsonError(403, "invalid_request", "Cross-site requests are not allowed.");
  if (isBookingCooldownActive(request)) {
    return jsonError(429, "rate_limited", bookingCooldownMessage(request));
  }
  if (isRateLimited(request, "verify", 20, 10 * 60_000)) {
    return jsonError(429, "rate_limited", "Too many attempts. Please try again later.");
  }

  const body = (await request.json().catch(() => null)) as { token?: unknown; start?: unknown } | null;
  const start = typeof body?.start === "string" ? body.start.trim().slice(0, 40) : "";
  if (Number.isNaN(Date.parse(start))) return jsonError(400, "invalid_request", "Pick a time first.");

  if (!isTurnstileEnabled()) return jsonOk({ pass: issueHumanPass(kind, start) } satisfies VerifyHumanResponse);

  const token = typeof body?.token === "string" ? body.token : "";
  if (!token) return jsonError(400, "captcha_failed", "Verification failed. Please try again.");

  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip");
    if (!(await verifyTurnstileToken(token, ip))) {
      return jsonError(403, "captcha_failed", "We couldn't verify you're human. Please try again.");
    }
  } catch (error) {
    console.error("[booking] turnstile", error);
    return jsonError(502, "upstream_error", "Verification is unavailable. Please try again.");
  }

  return jsonOk({ pass: issueHumanPass(kind, start) } satisfies VerifyHumanResponse);
}

export async function handleBookingAppointmentsPost(request: Request, kind: string) {
  if (!isBookingKind(kind)) return jsonError(404, "invalid_request", "Unknown booking page.");
  if (!isSameOrigin(request)) return jsonError(403, "invalid_request", "Cross-site requests are not allowed.");
  if (!isBookingConfigured(kind)) return jsonError(503, "not_configured", "Online booking is not available right now.");
  if (isBookingCooldownActive(request)) {
    return jsonError(429, "rate_limited", bookingCooldownMessage(request));
  }
  if (isRateLimited(request, "appointments", 5, 10 * 60_000)) {
    return jsonError(429, "rate_limited", "Too many booking attempts. Please try again later.");
  }

  const body = (await request.json().catch(() => null)) as Partial<CreateBookingRequest> | null;
  if (!body || typeof body !== "object") return jsonError(400, "invalid_request", "Expected a JSON body.");

  // Bots fill every field; pretend success so they don't retry.
  if (text(body.website, 200)) return jsonOk({ start: body.start, end: body.start, joinWebUrl: null });

  if (isTurnstileEnabled() && !isValidHumanPass(body.humanPass, kind, text(body.start, 40))) {
    return jsonError(403, "captcha_failed", "Your verification expired. Please pick the time again.");
  }

  const answers = Object.fromEntries(
    Object.entries(body.answers && typeof body.answers === "object" ? body.answers : {})
      .map(([id, value]) => [id, text(value, 1000)] as const)
      .filter(([, value]) => value),
  );
  const booking = {
    start: text(body.start, 40),
    name: text(body.name, 120),
    email: text(body.email, 254).toLowerCase(),
    phone: text(body.phone, 40),
    notes: text(body.notes, 2000),
    timeZone: text(body.timeZone, 64),
    answers,
  };

  const fields: Record<string, string> = {};
  if (Number.isNaN(Date.parse(booking.start))) fields.start = "invalid";
  if (kind === "demo") {
    Object.assign(fields, intakeFieldErrors(booking));
    if (!Object.keys(fields).length) booking.notes = formatIntakeNotes(booking.answers);
  } else {
    if (!booking.name) fields.name = "required";
    if (!booking.email) fields.email = "required";
    else if (!EMAIL_RE.test(booking.email)) fields.email = "invalid";
    if (booking.phone && !/^[+\d][\d\s().-]{5,}$/.test(booking.phone)) fields.phone = "invalid";
  }

  try {
    if (kind !== "demo") Object.assign(fields, await validateAnswers(kind, answers));
    if (Object.keys(fields).length) {
      return jsonError(400, "invalid_request", "Please check the highlighted fields.", fields);
    }
    const created = await createAppointment(kind, booking);
    return jsonOk(created, 0, { "Set-Cookie": markBookingSuccess(request) });
  } catch (error) {
    return handleBookingError(error);
  }
}
