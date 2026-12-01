import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "th", "id", "ms", "zh", "zh-TW"],
  defaultLocale: "en",
  localePrefix: "as-needed",
});

export type Locale = (typeof routing.locales)[number];

export const localeOptions: Record<
  Locale,
  { name: string; englishName: string; short: string; ogLocale: string }
> = {
  en: { name: "English", englishName: "English", short: "EN", ogLocale: "en_US" },
  th: { name: "ไทย", englishName: "Thai", short: "TH", ogLocale: "th_TH" },
  id: { name: "Bahasa Indonesia", englishName: "Indonesian", short: "ID", ogLocale: "id_ID" },
  ms: { name: "Bahasa Melayu", englishName: "Malay", short: "MS", ogLocale: "ms_MY" },
  zh: { name: "中文（普通话）", englishName: "Chinese Mandarin", short: "中文", ogLocale: "zh_CN" },
  "zh-TW": { name: "台灣中文", englishName: "Taiwanese", short: "台灣", ogLocale: "zh_TW" },
};

export const translatedLocales = routing.locales.filter(
  (locale) => locale !== routing.defaultLocale,
);

/** Routes that only exist in English; links to them are never prefixed. */
const englishOnlyPaths = ["/blog/detail", "/blog/php2shell"];

// Longest first so `/zh-TW` is not read as `/zh`.
const localePrefixRe = new RegExp(
  `^/(${[...translatedLocales].sort((a, b) => b.length - a.length).join("|")})(?=/|$|[?#])`,
);

export function isEnglishOnly(pathname: string) {
  return englishOnlyPaths.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
}

export function localeFromPath(pathname: string): Locale {
  const match = pathname.match(localePrefixRe);
  return match ? (match[1] as Locale) : routing.defaultLocale;
}

/** Removes a `/th` or `/id` prefix: `/th/products/x/` → `/products/x/`. */
export function stripLocale(path: string): string {
  const stripped = path.replace(localePrefixRe, "");
  return stripped === "" || stripped.startsWith("?") || stripped.startsWith("#")
    ? `/${stripped}`
    : stripped;
}

/**
 * Prefixes an internal path with the locale. External URLs, hash links,
 * files (`.pdf`, `.png`, …) and English-only routes pass through unchanged.
 */
export function localePath(locale: Locale, path: string): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const base = stripLocale(path);
  if (locale === routing.defaultLocale) return base;

  const pathname = base.split(/[?#]/)[0];
  if (/\.[a-z0-9]+$/i.test(pathname) || isEnglishOnly(pathname)) return base;
  return base === "/" ? `/${locale}/` : `/${locale}${base}`;
}

export function localeHomePath(locale: Locale): string {
  return localePath(locale, "/");
}

/** hreflang → path map for a page that exists in every locale. */
export function languageAlternates(path: string): Record<string, string> {
  return {
    ...Object.fromEntries(routing.locales.map((locale) => [locale, localePath(locale, path)])),
    "x-default": localePath(routing.defaultLocale, path),
  };
}

export const homeLanguageAlternates = languageAlternates("/");
