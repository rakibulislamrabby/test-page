import { products } from "@/content/products-data";
import { reports } from "@/content/reports";
import { solutionPages } from "@/content/solution-pages";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://axiler.com";

export const siteConfig = {
  name: "Axiler",
  productName: "Athena",
  legalName: "Axiler, Inc.",
  title: "Athena by Axiler | AppSec Suite",
  description:
    "AppSec Suite with Athena agentic modules (WAF, SAST, DAST, API, cloud) and Axiler Resolve cross-context triage. One ranked queue, full context, human approval.",
  tagline: "Five agents. One queue. Full context.",
  url: siteUrl,
  locale: "en_US",
  email: "sales@axiler.com",
  /** 1200×800 OG — large centered logo; LinkedIn crops center for the left thumbnail. */
  ogImage: "/images/og-image.png?v=3",
  ogImageWidth: 1200,
  ogImageHeight: 1200,
  twitterHandle: "@axiler",
} as const;

/** Book-a-call scheduling page */
export const demoPath = "/book-a-call";

/** Main product pages opened from the Products menu. */
export const athenaProductPath = "/product/athena";
export const resolveProductPath = "/product/resolve";

/** Public marketing routes included in sitemap and llms.txt */
export const publicRoutes = [
  { path: "/", priority: 1, changeFrequency: "weekly" as const },
  ...products.map((product) => ({
    path: `/products/${product.slug}`,
    priority: 0.85,
    changeFrequency: "monthly" as const,
  })),
  { path: "/products/axiler-resolve", priority: 0.85, changeFrequency: "monthly" as const },
  { path: athenaProductPath, priority: 0.9, changeFrequency: "monthly" as const },
  { path: resolveProductPath, priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/solutions", priority: 0.9, changeFrequency: "weekly" as const },
  ...solutionPages.map((page) => ({
    path: `/solutions/${page.slug}`,
    priority: 0.8,
    changeFrequency: "monthly" as const,
  })),
  { path: "/feature", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/company", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/company/press-kit", priority: 0.5, changeFrequency: "monthly" as const },
  { path: "/reports", priority: 0.75, changeFrequency: "monthly" as const },
  ...reports.map((report) => ({
    path: `/reports/${report.slug}`,
    priority: 0.6,
    changeFrequency: "monthly" as const,
  })),
  { path: "/events/govware-2026", priority: 0.7, changeFrequency: "weekly" as const },
  { path: "/blog", priority: 0.75, changeFrequency: "weekly" as const },
  { path: "/blog/php2shell", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/blog/detail", priority: 0.6, changeFrequency: "monthly" as const },
  { path: demoPath, priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/terms-condition", priority: 0.3, changeFrequency: "yearly" as const },
] as const;

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
