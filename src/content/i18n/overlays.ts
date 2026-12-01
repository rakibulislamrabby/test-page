import type { Locale } from "@/i18n/routing";
import { overlays as id } from "./id";
import { overlays as ms } from "./ms";
import { overlays as th } from "./th";
import type { LocaleOverlays } from "./types";
import { overlays as zh } from "./zh";
import { overlays as zhTW } from "./zh-TW";

const byLocale: Partial<Record<Locale, LocaleOverlays>> = { th, id, ms, zh, "zh-TW": zhTW };

/** Picks the same piece of every locale's overlays, for `localize()`. */
export function overlaysFor<T>(
  select: (overlays: LocaleOverlays) => T | undefined,
): Partial<Record<Locale, T>> {
  return Object.fromEntries(
    Object.entries(byLocale).map(([locale, overlays]) => [locale, select(overlays)]),
  );
}
