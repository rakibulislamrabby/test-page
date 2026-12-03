import { V2Footer } from "@/components/v2-component/chrome/V2Footer";
import { V2Header } from "@/components/v2-component/chrome/V2Header";
import { reports, reportPath, type Report } from "@/content/reports";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import "../home/home.css";
import "./reports.css";

export function ReportsPageV2({ locale = routing.defaultLocale }: { locale?: Locale }) {
  return (
    <div className="v2" lang={locale}>
      <V2Header />
      <main className="v2-reports">
        <div className="v2-wrap">
          <h1>Reports</h1>
          <ul className="v2-reports__grid">
            {reports.map((report) => (
              <li key={report.slug}>
                <ReportCard report={report} />
              </li>
            ))}
          </ul>
        </div>
      </main>
      <V2Footer locale={locale} />
    </div>
  );
}

function ReportCard({ report }: { report: Report }) {
  return (
    <Link href={reportPath(report.slug)} className="v2-report-card">
      <span className="v2-report-card__stage">
        <img src={report.cover} alt="" />
      </span>
      <span className="v2-report-card__body">
        <h2>{report.title}</h2>
        <span className="v2-report-card__more">Learn more</span>
      </span>
    </Link>
  );
}
