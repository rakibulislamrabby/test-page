import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ResolvePageV2 } from "@/components/v2-component/products/ResolvePageV2";
import { readLocale, type LocaleParams } from "@/i18n/params";
import { buildPageMetadata } from "@/lib/seo";

type Props = { params: LocaleParams };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await readLocale(params);
  const t = await getTranslations({ locale, namespace: "Resolve.meta.resolve" });
  return buildPageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/products/axiler-resolve",
    keywords: [
      "Axiler Resolve",
      "ASPM",
      "vulnerability prioritization",
      "finding correlation",
      "human-in-the-loop approval",
    ],
    locale,
  });
}

export default async function Page({ params }: Props) {
  return <ResolvePageV2 locale={await readLocale(params)} />;
}
