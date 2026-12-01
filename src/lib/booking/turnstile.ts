import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import type { BookingKind } from "./types";

export const TURNSTILE_ACTION = "book_slot";

const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
/** How long the visitor has to fill in the details form after passing the check. */
const PASS_TTL_MS = 30 * 60_000;

function secret() {
  return process.env.turnstile_secret_key ?? process.env.TURNSTILE_SECRET_KEY ?? "";
}

/**
 * Enforced only in production. `npm run dev` skips it so localhost can open the
 * details step; the live site key does not allow that hostname.
 */
export function isTurnstileEnabled() {
  return process.env.NODE_ENV === "production" && Boolean(secret());
}

export async function verifyTurnstileToken(token: string, remoteIp?: string | null) {
  const body = new URLSearchParams({ secret: secret(), response: token });
  if (remoteIp) body.set("remoteip", remoteIp);

  const response = await fetch(VERIFY_URL, { method: "POST", body, cache: "no-store" });
  if (!response.ok) throw new Error(`Turnstile verify failed (${response.status})`);
  const result = (await response.json()) as { success: boolean; action?: string; "error-codes"?: string[] };

  // Cloudflare's test keys omit `action`; real tokens always carry it.
  return result.success && (!result.action || result.action === TURNSTILE_ACTION);
}

function sign(payload: string) {
  return createHmac("sha256", `booking-pass:${secret()}`).update(payload).digest("base64url");
}

/** Short-lived proof that this visitor passed Turnstile for this slot. */
export function issueHumanPass(kind: BookingKind, start: string) {
  const expiresAt = Date.now() + PASS_TTL_MS;
  return `${expiresAt}.${sign(`${kind}|${start}|${expiresAt}`)}`;
}

export function isValidHumanPass(pass: unknown, kind: BookingKind, start: string) {
  if (typeof pass !== "string") return false;
  const [expiresRaw, signature] = pass.split(".");
  const expiresAt = Number(expiresRaw);
  if (!signature || !Number.isFinite(expiresAt) || expiresAt < Date.now()) return false;

  const expected = Buffer.from(sign(`${kind}|${start}|${expiresAt}`));
  const actual = Buffer.from(signature);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}
