import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { HomePageV2 } from "@/components/v2-component/home/HomePageV2";
import { readLocale } from "@/i18n/params";
import { buildPageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await readLocale(params);
  const t = await getTranslations({ locale, namespace: "Home.meta" });
  return buildPageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/",
    absolute: true,
    locale,
  });
}

export default async function LocalizedHomePage({ params }: Props) {
  return <HomePageV2 locale={await readLocale(params)} />;
}
