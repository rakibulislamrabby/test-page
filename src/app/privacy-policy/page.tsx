import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import {
  PRIVACY_LAST_UPDATED,
  PrivacyPolicyContent,
} from "@/components/legal/PrivacyPolicyContent";
import { LegalPageV2 } from "@/components/v2-component/legal/LegalPageV2";
import { readLocale, type LocaleParams } from "@/i18n/params";
import { buildPageMetadata } from "@/lib/seo";

type Props = { params: LocaleParams };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await readLocale(params);
  const t = await getTranslations({ locale, namespace: "Legal.meta.privacy" });
  return buildPageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/privacy-policy",
    locale,
  });
}

export default async function Page({ params }: Props) {
  const locale = await readLocale(params);
  const t = await getTranslations({ locale, namespace: "Legal.privacy" });

  return (
    <LegalPageV2 locale={locale} title={t("title")} subtitle={t("subtitle")} lastUpdated={PRIVACY_LAST_UPDATED}>
      <PrivacyPolicyContent locale={locale} />
    </LegalPageV2>
  );
}
