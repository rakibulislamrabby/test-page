import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { V2Footer } from "@/components/v2-component/chrome/V2Footer";
import { V2Header } from "@/components/v2-component/chrome/V2Header";
import { routing, type Locale } from "@/i18n/routing";
import { EnglishVersionLink } from "./EnglishVersionLink";
import "../home/home.css";
import "@/components/legal/legal-page.css";
import "./legal-page-v2.css";

const DATE_LOCALES: Partial<Record<Locale, string>> = {
  th: "th-TH",
  id: "id-ID",
  ms: "ms-MY",
  zh: "zh-CN",
  "zh-TW": "zh-TW",
};

function formatLastUpdated(lastUpdated: string, locale: Locale) {
  const dateLocale = DATE_LOCALES[locale];
  const date = new Date(lastUpdated);
  if (!dateLocale || Number.isNaN(date.getTime())) return lastUpdated;
  return date.toLocaleDateString(dateLocale, { year: "numeric", month: "long", day: "numeric" });
}

export async function LegalPageV2({
  kicker,
  title,
  subtitle,
  lastUpdated,
  children,
  englishHref,
  locale = routing.defaultLocale,
}: {
  locale?: Locale;
  kicker?: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  /** English version of this page; derived from the current URL when omitted. */
  englishHref?: string;
  children: ReactNode;
}) {
  const t = await getTranslations({ locale, namespace: "Legal" });
  const isTranslated = locale !== routing.defaultLocale;

  return (
    <div className="v2" lang={locale}>
      <V2Header />
      <main className="v2-legal">
        <section className="v2-legal-hero">
          <div className="v2-hero__grid" aria-hidden="true" />
          <div className="v2-hero__glow v2-hero__glow-a" aria-hidden="true" />
          <div className="v2-hero__glow v2-hero__glow-b" aria-hidden="true" />
          <div className="v2-wrap v2-legal-hero__inner">
            <p className="v2-kicker">
              <span>{kicker ?? t("kicker")}</span>
              {t("policies")}
            </p>
            <h1>{title}</h1>
            <p className="v2-legal-hero__sub">{subtitle}</p>
            <p className="v2-legal-hero__meta">
              {t.rich("lastUpdated", {
                date: formatLastUpdated(lastUpdated, locale),
                strong: (chunks) => <strong>{chunks}</strong>,
              })}
            </p>
          </div>
        </section>
        <div className="v2-legal-body">
          {isTranslated ? (
            <p className="legal-page__highlight v2-legal-notice" role="note">
              {t("notice.text")}{" "}
              <EnglishVersionLink href={englishHref}>{t("notice.link")}</EnglishVersionLink>
            </p>
          ) : null}
          {children}
        </div>
      </main>
      <V2Footer locale={locale} />
    </div>
  );
}
