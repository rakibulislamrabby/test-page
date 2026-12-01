import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import {
  TERMS_LAST_UPDATED,
  TermsAndConditionsContent,
} from "@/components/legal/TermsAndConditionsContent";
import { LegalPageV2 } from "@/components/v2-component/legal/LegalPageV2";
import { readLocale, type LocaleParams } from "@/i18n/params";
import { buildPageMetadata } from "@/lib/seo";

type Props = { params: LocaleParams };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await readLocale(params);
  const t = await getTranslations({ locale, namespace: "Legal.meta.terms" });
  return buildPageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/terms-condition",
    locale,
  });
}

export default async function Page({ params }: Props) {
  const locale = await readLocale(params);
  const t = await getTranslations({ locale, namespace: "Legal.terms" });

  return (
    <LegalPageV2 locale={locale} title={t("title")} subtitle={t("subtitle")} lastUpdated={TERMS_LAST_UPDATED}>
      <TermsAndConditionsContent locale={locale} />
    </LegalPageV2>
  );
}
