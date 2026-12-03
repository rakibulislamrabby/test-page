import type { Metadata } from "next";
import { ReportsPageV2 } from "@/components/v2-component/reports/ReportsPageV2";
import { readLocale, type LocaleParams } from "@/i18n/params";
import { buildPageMetadata } from "@/lib/seo";

type Props = { params: LocaleParams };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await readLocale(params);
  return buildPageMetadata({
    title: "Reports",
    description:
      "Guides, benchmarks, and field notes from Axiler on agentic AppSec, triage, virtual patching, and cloud weight.",
    path: "/reports",
    keywords: ["Axiler reports", "agentic AppSec", "Athena", "security guides"],
    locale,
  });
}

export default async function Page({ params }: Props) {
  return <ReportsPageV2 locale={await readLocale(params)} />;
}
