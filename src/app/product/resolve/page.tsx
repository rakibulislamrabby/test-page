import type { Metadata } from "next";
import { ProductHubPage } from "@/components/v2-component/products/ProductHubPage";
import { readLocale, type LocaleParams } from "@/i18n/params";
import { buildPageMetadata } from "@/lib/seo";
import { resolveProductPath } from "@/lib/site";

type Props = { params: LocaleParams };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await readLocale(params);
  return buildPageMetadata({
    title: "Axiler Resolve",
    description:
      "Axiler Resolve is the triage layer under Athena. It merges findings from Athena agents and third-party scanners, verifies asset weight with your team, and ranks one queue.",
    path: resolveProductPath,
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
  return <ProductHubPage id="resolve" locale={await readLocale(params)} />;
}
