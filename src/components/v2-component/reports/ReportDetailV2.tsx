import { ChevronRight } from "lucide-react";
import { V2Footer } from "@/components/v2-component/chrome/V2Footer";
import { V2Header } from "@/components/v2-component/chrome/V2Header";
import { reports, reportPath, type Report } from "@/content/reports";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { ReportDownloadForm } from "./ReportDownloadForm";
import "../home/home.css";
import "./reports.css";

export function ReportDetailV2({
  report,
  locale = routing.defaultLocale,
}: {
  report: Report;
  locale?: Locale;
}) {
  const others = reports.filter((item) => item.slug !== report.slug).slice(0, 3);

  return (
    <div className="v2" lang={locale}>
      <V2Header />
      <main className="v2-report">
        <div className="v2-wrap">
          <div className="v2-report__layout">
            <div className="v2-report__copy">
              <nav className="v2-report__crumb" aria-label="Breadcrumb">
                <Link href="/reports">Reports</Link>
                <ChevronRight size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>{report.title}</span>
              </nav>
              <h1>{report.title}</h1>
              <p className="v2-report__lede">{report.summary}</p>
              <ul className="v2-report__highlights">
                {report.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <aside className="v2-report__rail">
              <div className="v2-report__stage">
                <img src={report.cover} alt="" />
              </div>
              <ReportDownloadForm slug={report.slug} pdf={report.pdf} pdfName={report.pdfName} />
            </aside>
            <article className="v2-report__body">
              <section>
                <h2>Key Findings</h2>
                <ul className="v2-report__highlights">
                  {report.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
              {report.sections.map((section) => (
                <section key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.body ? <p>{section.body}</p> : null}
                  {section.items ? (
                    <ul>
                      {section.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}
              <aside className="v2-report__byline">
                <p>
                  <strong>Axiler</strong>
                </p>
                <p>
                  Product datasheet for the Athena AppSec Suite. For a walkthrough of your own
                  findings, write to <a href="mailto:sales@axiler.com">sales@axiler.com</a>.
                </p>
              </aside>
            </article>
          </div>
          <section className="v2-report__more">
            <h2>More reports</h2>
            <ul>
              {others.map((item) => (
                <li key={item.slug}>
                  <Link href={reportPath(item.slug)} className="v2-report-card">
                    <span className="v2-report-card__stage">
                      <img src={item.cover} alt="" />
                    </span>
                    <span className="v2-report-card__body">
                      <h2>{item.title}</h2>
                      <span className="v2-report-card__more">Learn more</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <V2Footer locale={locale} />
    </div>
  );
}
