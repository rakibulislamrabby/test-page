import { ArrowUpRight, ChevronRight } from "lucide-react";
import { V2Footer } from "@/components/v2-component/chrome/V2Footer";
import { V2Header } from "@/components/v2-component/chrome/V2Header";
import { pressBoilerplate, pressCoverage } from "@/content/press-kit";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { siteConfig } from "@/lib/site";
import "../home/home.css";
import "./press-kit.css";

export function PressKitPageV2({ locale = routing.defaultLocale }: { locale?: Locale }) {
  return (
    <div className="v2" lang={locale}>
      <V2Header />
      <main className="v2-press">
        <div className="v2-wrap">
          <nav className="v2-press__crumb" aria-label="Breadcrumb">
            <Link href="/company">Company</Link>
            <ChevronRight size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Press kit</span>
          </nav>
          <h1>Press kit</h1>
          <p className="v2-press__lede">
Coverage and a short description of Axiler for stories about the company.
          </p>

          <section className="v2-press__section">
            <h2>In the press</h2>
            <ul className="v2-press__stories">
              {pressCoverage.map((story) => (
                <li key={story.href}>
                  <a href={story.href} target="_blank" rel="noreferrer">
                    <span>
                      {story.outlet}
                      <span className="v2-press__date">{story.date}</span>
                    </span>
                    <strong>{story.title}</strong>
                    <em>
                      Read article
                      <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                    </em>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section className="v2-press__section">
            <h2>Boilerplate</h2>
            <p className="v2-press__copy">{pressBoilerplate}</p>
          </section>

          <p className="v2-press__contact">
            For press inquiries, write to <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
          </p>
        </div>
      </main>
      <V2Footer locale={locale} />
    </div>
  );
}
