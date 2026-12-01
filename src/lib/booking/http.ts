import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { BookingUnavailableError } from "./bookings";
import { GraphError } from "./graph";
import type { BookingErrorCode, BookingErrorResponse } from "./types";

export function jsonError(
  status: number,
  error: BookingErrorCode,
  message: string,
  fields?: Record<string, string>,
) {
  return Response.json({ error, message, ...(fields ? { fields } : {}) } satisfies BookingErrorResponse, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export function jsonOk(body: unknown, cacheSeconds = 0, extraHeaders?: HeadersInit) {
  const headers = new Headers(extraHeaders);
  if (!headers.has("Cache-Control")) {
    headers.set(
      "Cache-Control",
      cacheSeconds > 0 ? `private, max-age=${cacheSeconds}` : "no-store",
    );
  }
  return Response.json(body, { headers });
}

/** Maps thrown errors to a response without leaking Graph internals to the browser. */
export function handleBookingError(error: unknown) {
  if (error instanceof BookingUnavailableError) return jsonError(409, "slot_unavailable", error.message);
  if (error instanceof GraphError && error.code === "not_configured") {
    console.error("[booking]", error.message);
    return jsonError(503, "not_configured", "Online booking is not available right now.");
  }
  console.error("[booking]", error);
  return jsonError(502, "upstream_error", "The booking service did not respond. Please try again.");
}

/** Origins allowed to call the booking API (site + Amplify default domain). */
export const BOOKING_CORS_ORIGINS = [
  "https://axiler.com",
  "https://www.axiler.com",
  "https://main.d1r8uqk3zo68b0.amplifyapp.com",
] as const;

/** Reflect an allowed Origin for CORS, or null when the request Origin is not permitted. */
export function bookingCorsOrigin(origin: string | null | undefined): string | null {
  if (!origin) return null;
  if ((BOOKING_CORS_ORIGINS as readonly string[]).includes(origin)) return origin;
  // Local Next/dev against a non-production Lambda or `next dev` routes.
  if (process.env.NODE_ENV !== "production") {
    try {
      if (new URL(origin).hostname === "localhost") return origin;
    } catch {
      return null;
    }
  }
  return null;
}

/** Blocks cross-site form posts. Browsers always send Origin on POST. */
export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  // Port-forwarded dev servers see a different port than the browser does.
  if (process.env.NODE_ENV !== "production" && new URL(origin).hostname === "localhost") return true;
  if (bookingCorsOrigin(origin)) return true;
  const allowed = new Set(
    [new URL(request.url).origin, process.env.NEXT_PUBLIC_SITE_URL]
      .filter(Boolean)
      .map((value) => new URL(value as string).origin),
  );
  return allowed.has(origin);
}

const BOOKING_COOLDOWN_MS = 30 * 60_000;
const COOLDOWN_COOKIE = "axiler_book_cd";

type RateStore = {
  windows: Map<string, { count: number; resetAt: number }>;
  bookingCooldown: Map<string, number>;
};

const globalStore = globalThis as typeof globalThis & { __axilerBookingRate?: RateStore };
const store: RateStore = globalStore.__axilerBookingRate ?? {
  windows: new Map(),
  bookingCooldown: new Map(),
};
globalStore.__axilerBookingRate = store;

function clientIp(request: Request) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local"
  );
}

function cooldownSecret() {
  return (
    process.env.turnstile_secret_key ||
    process.env.TURNSTILE_SECRET_KEY ||
    process.env.BOOKING_COOLDOWN_SECRET ||
    "local-dev-cooldown"
  );
}

function signCooldown(expiresAt: number) {
  return createHmac("sha256", `booking-cooldown:${cooldownSecret()}`)
    .update(String(expiresAt))
    .digest("base64url");
}

function cookieValue(header: string | null, name: string) {
  if (!header) return "";
  for (const part of header.split(";")) {
    const [rawName, ...rest] = part.trim().split("=");
    if (rawName === name) return decodeURIComponent(rest.join("="));
  }
  return "";
}

function pruneExpired(map: Map<string, number>, now: number) {
  if (map.size <= 10_000) return;
  for (const [key, until] of map) if (until <= now) map.delete(key);
}

/**
 * Fixed-window limiter per client IP. In-memory, so it is per server instance —
 * enough for a single Node process; use a shared store if this is scaled out.
 */
export function isRateLimited(request: Request, bucket: string, limit: number, windowMs: number) {
  const key = `${bucket}:${clientIp(request)}`;
  const now = Date.now();
  const { windows } = store;

  if (windows.size > 10_000) {
    for (const [entryKey, entry] of windows) if (entry.resetAt <= now) windows.delete(entryKey);
  }

  const entry = windows.get(key);
  if (!entry || entry.resetAt <= now) {
    windows.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }
  entry.count += 1;
  return entry.count > limit;
}

function cooldownCookieExpiresAt(request: Request) {
  const raw = cookieValue(request.headers.get("cookie"), COOLDOWN_COOKIE);
  if (!raw) return null;
  const [expiresRaw, signature] = raw.split(".");
  const expiresAt = Number(expiresRaw);
  if (!signature || !Number.isFinite(expiresAt) || expiresAt < Date.now()) return null;
  const expected = Buffer.from(signCooldown(expiresAt));
  const actual = Buffer.from(signature);
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) return null;
  return expiresAt;
}

/** Absolute expiry timestamp for this visitor's rebook cooldown, or null when clear. */
export function bookingCooldownExpiresAt(request: Request) {
  const fromCookie = cooldownCookieExpiresAt(request);
  const now = Date.now();
  pruneExpired(store.bookingCooldown, now);
  const fromIp = store.bookingCooldown.get(clientIp(request));
  const candidates = [fromCookie, fromIp && fromIp > now ? fromIp : null].filter(
    (value): value is number => typeof value === "number",
  );
  if (!candidates.length) return null;
  return Math.max(...candidates);
}

/** True when this visitor already booked successfully within the last 30 minutes. */
export function isBookingCooldownActive(request: Request) {
  return bookingCooldownExpiresAt(request) !== null;
}

/** e.g. booked 20 min ago → "…try again after 10 minutes." */
export function bookingCooldownMessage(request: Request) {
  const expiresAt = bookingCooldownExpiresAt(request);
  const remainingMs = expiresAt ? expiresAt - Date.now() : BOOKING_COOLDOWN_MS;
  const minutes = Math.max(1, Math.ceil(remainingMs / 60_000));
  const unit = minutes === 1 ? "minute" : "minutes";
  return `No booking available at this time. Please try again after ${minutes} ${unit}.`;
}

/**
 * Start the 30-minute no-rebook window after a successful appointment.
 * Cookie works across Amplify instances; IP map covers the current process.
 */
export function markBookingSuccess(request: Request) {
  const now = Date.now();
  const expiresAt = now + BOOKING_COOLDOWN_MS;
  pruneExpired(store.bookingCooldown, now);
  store.bookingCooldown.set(clientIp(request), expiresAt);

  // First-party (axiler.com) keeps Lax. Cross-site Lambda Function URL needs
  // SameSite=None; Secure so the browser stores the cooldown cookie for axiler.com.
  const host = new URL(request.url).hostname.toLowerCase();
  const firstParty = host === "axiler.com" || host === "www.axiler.com";
  const sameSite = firstParty ? "Lax" : "None";
  const secure = firstParty ? (request.url.startsWith("https:") ? "; Secure" : "") : "; Secure";
  return `${COOLDOWN_COOKIE}=${expiresAt}.${signCooldown(expiresAt)}; Path=/; Max-Age=${Math.floor(BOOKING_COOLDOWN_MS / 1000)}; HttpOnly; SameSite=${sameSite}${secure}`;
}
