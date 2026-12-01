import { hasLocale } from "next-intl";
import { routing, type Locale } from "./routing";

/** Route params of a page that is served both at `/x` (English) and `/[locale]/x`. */
export type LocaleParams<T extends object = object> = Promise<T & { locale?: string }>;

export async function readLocale(params: LocaleParams): Promise<Locale> {
  const { locale } = await params;
  return hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
}
