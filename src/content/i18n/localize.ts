import { routing, type Locale } from "@/i18n/routing";

/** Translated copy of `T`: same shape, every string optional. */
export type Overlay<T> = T extends string
  ? string
  : T extends (...args: never[]) => unknown
    ? never
    : T extends readonly (infer U)[]
      ? readonly (Overlay<U> | null)[]
      : T extends object
        ? { readonly [K in keyof T]?: Overlay<T[K]> }
        : never;

/**
 * Keys that identify, link or style content and must never change per locale.
 * Only scalar values are locked; objects under these keys (e.g. `image: { src, alt }`)
 * still merge, with their own protected keys locked.
 */
const protectedKeys = new Set([
  "slug",
  "id",
  "href",
  "ctaHref",
  "url",
  "icon",
  "src",
  "image",
  "heroImage",
  "photo",
  "anchor",
  "layout",
  "visual",
  "heroVisual",
  "accent",
  "tone",
  "download",
  "linkedin",
  "startsAt",
  "endsAt",
]);

function merge(base: unknown, overlay: unknown): unknown {
  if (overlay === undefined || overlay === null) return base;
  if (typeof base === "string") return typeof overlay === "string" ? overlay : base;
  if (Array.isArray(base)) {
    if (!Array.isArray(overlay)) return base;
    return base.map((item, index) => merge(item, overlay[index]));
  }
  if (base && typeof base === "object" && typeof overlay === "object") {
    const result: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [key, value] of Object.entries(overlay as Record<string, unknown>)) {
      if (!(key in result)) continue;
      if (protectedKeys.has(key) && (typeof result[key] !== "object" || result[key] === null)) continue;
      result[key] = merge(result[key], value);
    }
    return result;
  }
  return base;
}

/** Returns `base` with translated strings from the locale's overlay; English is the fallback. */
export function localize<T>(
  base: T,
  locale: Locale,
  overlays: Partial<Record<Locale, Overlay<T>>>,
): T {
  if (locale === routing.defaultLocale) return base;
  return merge(base, overlays[locale]) as T;
}
