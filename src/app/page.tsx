import type { Metadata } from "next";
import { HomePageV2 } from "@/components/v2-component/home/HomePageV2";
import { JsonLd } from "@/components/seo/JsonLd";
import { metadata as pageMeta } from "@/content/home";
import {
  buildPageMetadata,
  organizationJsonLd,
  softwareApplicationJsonLd,
  websiteJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: pageMeta.title,
  description: pageMeta.description,
  path: "/",
  absolute: true,
  keywords: [
    "agentic AppSec",
    "application security platform",
    "WAF SAST DAST",
    "Axiler Resolve",
    "Athena security",
  ],
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={[organizationJsonLd(), websiteJsonLd(), softwareApplicationJsonLd()]} />
      <HomePageV2 />
    </>
  );
}
