import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { FeaturePageV2 } from "@/components/v2-component/feature/FeaturePageV2";
import { readLocale, type LocaleParams } from "@/i18n/params";
import { buildPageMetadata } from "@/lib/seo";

type Props = { params: LocaleParams };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await readLocale(params);
  const t = await getTranslations({ locale, namespace: "Feature.meta" });
  return buildPageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/feature",
    keywords: [
      "agentic AppSec",
      "Athena modules",
      "Axiler Resolve",
      "WAF SAST DAST",
      "API security",
      "cloud security",
    ],
    locale,
  });
}

export default async function Page({ params }: Props) {
  return <FeaturePageV2 locale={await readLocale(params)} />;
}
