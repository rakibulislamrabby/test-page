import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { HtmlLang } from "@/components/HtmlLang";
import { getClientMessages } from "@/i18n/client-messages";
import { routing, translatedLocales, type Locale } from "@/i18n/routing";

export const dynamicParams = false;

/** The site has its own language switcher, so stop the browser offering machine translation. */
export const metadata: Metadata = {
  other: { google: "notranslate" },
};

export function generateStaticParams() {
  return translatedLocales.map((locale) => ({ locale }));
}

/** Scripts Plus Jakarta Sans doesn't cover. */
const fontFamilies: Partial<Record<Locale, string>> = {
  th: "Noto+Sans+Thai:wght@300;400;500;600;700;800",
  zh: "Noto+Sans+SC:wght@400;500;600;700",
  "zh-TW": "Noto+Sans+TC:wght@400;500;600;700",
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale) || locale === routing.defaultLocale) notFound();

  const messages = await getClientMessages(locale);

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <HtmlLang lang={locale} />
      {fontFamilies[locale] ? (
        <link
          rel="stylesheet"
          href={`https://fonts.googleapis.com/css2?family=${fontFamilies[locale]}&display=swap`}
          precedence="default"
        />
      ) : null}
      {children}
    </NextIntlClientProvider>
  );
}
