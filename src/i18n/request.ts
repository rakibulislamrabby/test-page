import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { routing, type Locale } from "./routing";

type Messages = Record<string, unknown>;

const loaders: Record<Locale, () => Promise<{ default: Messages }>> = {
  en: () => import("../../messages/en"),
  th: () => import("../../messages/th"),
  id: () => import("../../messages/id"),
  ms: () => import("../../messages/ms"),
  zh: () => import("../../messages/zh"),
  "zh-TW": () => import("../../messages/zh-TW"),
};

/** Fills keys a locale hasn't translated yet with the English text. */
function withFallback(base: Messages, overrides: Messages): Messages {
  const result: Messages = { ...base };
  for (const [key, value] of Object.entries(overrides)) {
    const fallback = base[key];
    result[key] =
      value && typeof value === "object" && !Array.isArray(value) && fallback && typeof fallback === "object"
        ? withFallback(fallback as Messages, value as Messages)
        : value;
  }
  return result;
}

// `output: "export"` has no middleware and no request headers, so the request
// locale is never read. Callers pass `locale` explicitly; otherwise English.
export default getRequestConfig(async ({ locale }) => {
  const resolved = hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
  const english = (await loaders.en()).default;
  const messages =
    resolved === routing.defaultLocale
      ? english
      : withFallback(english, (await loaders[resolved]()).default);

  return { locale: resolved, messages };
});
