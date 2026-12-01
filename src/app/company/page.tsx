import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { preload } from "react-dom";
import { CompanyPageV2 } from "@/components/v2-component/company/CompanyPageV2";
import { founder } from "@/content/about-data";
import { teamMembers } from "@/content/team-data";
import { readLocale, type LocaleParams } from "@/i18n/params";
import { buildPageMetadata } from "@/lib/seo";

type Props = { params: LocaleParams };

const preloadPhotos = [founder.photo, ...teamMembers.map((person) => person.photo)];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await readLocale(params);
  const t = await getTranslations({ locale, namespace: "Company.meta" });
  return buildPageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/company",
    keywords: ["Axiler team", "Jubaer Al Nazi", "application security", "Axiler company"],
    locale,
  });
}

export default async function Page({ params }: Props) {
  // Rendering <link> elements first would make them the page's first DOM node,
  // which stops Next.js from scrolling to the top on client navigation.
  preloadPhotos.forEach((href) => preload(href, { as: "image" }));

  return <CompanyPageV2 locale={await readLocale(params)} />;
}
