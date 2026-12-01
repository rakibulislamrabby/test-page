/** Shapes shared by the booking API routes and the client scheduler. */

export const bookingKinds = ["demo", "partner"] as const;
export type BookingKind = (typeof bookingKinds)[number];

export function isBookingKind(value: string): value is BookingKind {
  return (bookingKinds as readonly string[]).includes(value);
}

export type BookingQuestionType = "text" | "choice";

export interface BookingQuestion {
  id: string;
  label: string;
  type: BookingQuestionType;
  options: string[];
  required: boolean;
}

export interface BookingConfig {
  serviceName: string;
  durationMinutes: number;
  /** Furthest day a slot can be booked, as an ISO instant. */
  bookableUntil: string;
  questions: BookingQuestion[];
}

export interface BookingSlot {
  /** Slot start as an ISO instant (UTC). */
  start: string;
  /** An appointment already covers this time. The calendar shows it disabled. */
  booked?: boolean;
}

export interface AvailabilityResponse {
  slots: BookingSlot[];
}

export interface CreateBookingRequest {
  start: string;
  name: string;
  email: string;
  phone?: string;
  notes?: string;
  /** IANA zone of the visitor, used for confirmation emails. */
  timeZone?: string;
  /** Keyed by question id. */
  answers?: Record<string, string>;
  /** Honeypot: real visitors never fill this. */
  website?: string;
  /** Issued by the verify endpoint once Cloudflare Turnstile passes server-side. */
  humanPass?: string;
}

export interface VerifyHumanResponse {
  pass: string;
}

export interface CreateBookingResponse {
  start: string;
  end: string;
  joinWebUrl: string | null;
}

export type BookingErrorCode =
  | "not_configured"
  | "invalid_request"
  | "slot_unavailable"
  | "rate_limited"
  | "captcha_failed"
  | "upstream_error";

export interface BookingErrorResponse {
  error: BookingErrorCode;
  message: string;
  /** Field name (or question id) → problem, for `invalid_request`. */
  fields?: Record<string, string>;
}
