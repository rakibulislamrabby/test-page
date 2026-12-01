import type { Metadata } from "next";
import { ProductHubPage } from "@/components/v2-component/products/ProductHubPage";
import { readLocale, type LocaleParams } from "@/i18n/params";
import { buildPageMetadata } from "@/lib/seo";
import { athenaProductPath } from "@/lib/site";

type Props = { params: LocaleParams };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await readLocale(params);
  return buildPageMetadata({
    title: "Athena",
    description:
      "Athena is Axiler's agent layer. WAF, code analysis, DAST, API, and cloud security modules share live context, then hand one picture of each finding to Axiler Resolve.",
    path: athenaProductPath,
    keywords: [
      "Athena",
      "agentic security",
      "AppSec",
      "WAF",
      "SAST",
      "DAST",
      "Axiler",
    ],
    locale,
  });
}

export default async function Page({ params }: Props) {
  return <ProductHubPage id="athena" locale={await readLocale(params)} />;
}
