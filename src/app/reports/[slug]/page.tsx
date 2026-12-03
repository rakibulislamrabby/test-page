import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ReportDetailV2 } from "@/components/v2-component/reports/ReportDetailV2";
import { getReport, reports } from "@/content/reports";
import { readLocale, type LocaleParams } from "@/i18n/params";
import { buildPageMetadata } from "@/lib/seo";

interface ReportPageProps {
  params: LocaleParams<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return reports.map((report) => ({ slug: report.slug }));
}

export async function generateMetadata({ params }: ReportPageProps): Promise<Metadata> {
  const { slug } = await params;
  const locale = await readLocale(params);
  const report = getReport(slug);
  if (!report) return { title: "Report not found" };

  return buildPageMetadata({
    title: report.title,
    description: report.summary,
    path: `/reports/${report.slug}`,
    keywords: [report.title, report.kind, "Axiler", "Athena"],
    locale,
  });
}

export default async function Page({ params }: ReportPageProps) {
  const { slug } = await params;
  const report = getReport(slug);
  if (!report) notFound();
  return <ReportDetailV2 report={report} locale={await readLocale(params)} />;
}
