import { MOBILE_LENGTHS, type MobileCountry } from "./mobile-lengths";

type Rule = { dial: string; lengths: number[]; stripTrunk: boolean };

function parseLengths(spec: string) {
  const lengths: number[] = [];
  for (const part of spec.split(",")) {
    const [start, end] = part.split("-").map(Number);
    const last = end ?? start;
    for (let length = start; length <= last; length += 1) lengths.push(length);
  }
  return lengths;
}

function ruleFor(country: string): Rule | null {
  const raw = MOBILE_LENGTHS[country.toUpperCase() as MobileCountry];
  if (!raw) return null;
  const stripTrunk = raw.endsWith("+");
  const body = stripTrunk ? raw.slice(0, -1) : raw;
  const slash = body.indexOf("/");
  return {
    dial: body.slice(0, slash),
    lengths: parseLengths(body.slice(slash + 1)),
    stripTrunk,
  };
}

/** Digits allowed after the country code. Trunk 0 is dropped; the dial code already covers it. */
export function nationalSlotCount(country: string) {
  const rule = ruleFor(country);
  if (!rule) return 15;
  return Math.max(...rule.lengths);
}

/** Mask for react-phone-input-2. Dots are digits after the dial code. */
export function phoneMask(country: string) {
  const parts: string[] = [];
  let left = nationalSlotCount(country);
  while (left > 0) {
    const size = Math.min(3, left);
    parts.push(".".repeat(size));
    left -= size;
  }
  return parts.join(" ");
}

/**
 * Keep only the standard subscriber digits for the country.
 * A leading trunk 0 is removed once the dial code is already in the field
 * (Bangladesh local 01XXXXXXXXX becomes 1XXXXXXXXX after +880).
 */
export function trimNationalDigits(country: string, national: string) {
  let raw = national.replace(/\D/g, "");
  const rule = ruleFor(country);
  if (!rule) return raw.slice(0, 15);
  if (rule.stripTrunk && raw.startsWith("0")) raw = raw.slice(1);
  return raw.slice(0, Math.max(...rule.lengths));
}

export function formatCountryPhone(dial: string, national: string, country: string) {
  if (!national) return "";
  let index = 0;
  let body = "";
  for (const mark of phoneMask(country)) {
    if (index >= national.length) break;
    if (mark === ".") body += national[index++];
    else body += mark;
  }
  return `+${dial} ${body}`;
}

/** True when the digits after the dial code match that country's mobile length. */
export function isStandardMobile(phone: string, country: string) {
  const rule = ruleFor(country);
  const digits = phone.replace(/\D/g, "");
  if (!rule) return digits.length >= 8 && digits.length <= 15;
  if (!digits.startsWith(rule.dial)) return false;
  let national = digits.slice(rule.dial.length);
  if (rule.stripTrunk && national.startsWith("0")) national = national.slice(1);
  return rule.lengths.includes(national.length);
}
