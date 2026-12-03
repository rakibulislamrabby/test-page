import type { Metadata } from "next";
import { PressKitPageV2 } from "@/components/v2-component/company/PressKitPageV2";
import { readLocale, type LocaleParams } from "@/i18n/params";
import { buildPageMetadata } from "@/lib/seo";

type Props = { params: LocaleParams };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await readLocale(params);
  return buildPageMetadata({
    title: "Press kit",
    description: "Press coverage and a short description of Axiler.",
    path: "/company/press-kit",
    keywords: ["Axiler press", "Axiler press kit", "Athena"],
    locale,
  });
}

export default async function Page({ params }: Props) {
  return <PressKitPageV2 locale={await readLocale(params)} />;
}
