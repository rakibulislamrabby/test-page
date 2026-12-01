import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { StaticRedirect } from "@/components/StaticRedirect";
import { SolutionDetailV2 } from "@/components/v2-component/solutions/SolutionDetailV2";
import { getSolutionPage, solutionPages } from "@/content/solution-pages";
import { readLocale, type LocaleParams } from "@/i18n/params";
import { localePath } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";
import { solutionSlugRedirects } from "@/lib/static-redirects";

interface SolutionPageProps {
  params: LocaleParams<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return [
    ...solutionPages.map((page) => ({ slug: page.slug })),
    ...Object.keys(solutionSlugRedirects).map((slug) => ({ slug })),
  ];
}

export async function generateMetadata({ params }: SolutionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const locale = await readLocale(params);
  if (solutionSlugRedirects[slug]) {
    return { title: "Redirecting…", robots: { index: false, follow: true } };
  }
  const solution = getSolutionPage(slug, locale);
  if (!solution) return { title: "Solution Not Found" };
  const t = await getTranslations({ locale, namespace: "Solution" });

  return buildPageMetadata({
    title: t("metaTitle", { name: solution.name }),
    description: solution.sub,
    path: `/solutions/${solution.slug}`,
    keywords: [solution.name, ...solution.pills, "agentic security", "Axiler", "Athena"],
    locale,
  });
}

export default async function SolutionDetailPage({ params }: SolutionPageProps) {
  const { slug } = await params;
  const locale = await readLocale(params);
  const redirectedSlug = solutionSlugRedirects[slug];
  if (redirectedSlug) {
    return (
      <StaticRedirect
        href={localePath(locale, `/solutions/${redirectedSlug}`)}
        label="Agentic Code Analysis"
      />
    );
  }
  const solution = getSolutionPage(slug, locale);
  if (!solution) notFound();

  return <SolutionDetailV2 solution={solution} locale={locale} />;
}
