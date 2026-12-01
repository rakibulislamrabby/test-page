import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ScheduleDemoPageV2 } from "@/components/v2-component/booking/ScheduleDemoPageV2";
import { demoPath } from "@/lib/site";
import { readLocale, type LocaleParams } from "@/i18n/params";
import { buildPageMetadata } from "@/lib/seo";

type Props = { params: LocaleParams };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await readLocale(params);
  const t = await getTranslations({ locale, namespace: "Booking.meta" });
  return buildPageMetadata({
    title: t("title"),
    description: t("description"),
    path: demoPath,
    keywords: ["book a call", "book a demo", "AppSec demo", "Athena demo"],
    locale,
  });
}

export default async function Page({ params }: Props) {
  return <ScheduleDemoPageV2 locale={await readLocale(params)} />;
}
