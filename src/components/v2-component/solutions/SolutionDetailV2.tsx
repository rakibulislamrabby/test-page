import { ArrowRight, ArrowUpRight, CalendarDays, Check, X } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { LucideIcon } from "@/components/LucideIcon";
import { SectionHead } from "@/components/v2-component/booking/PartnerPageV2";
import { V2Footer } from "@/components/v2-component/chrome/V2Footer";
import { V2Header } from "@/components/v2-component/chrome/V2Header";
import { FlowDiagram } from "@/components/v2-component/products/FlowDiagram";
import { getSolutionPages, type SolutionPage } from "@/content/solution-pages";
import { Link } from "@/i18n/navigation";
import { demoPath } from "@/lib/site";
import "../home/home.css";
import "../products/product-page.css";
import "./solution-detail.css";
import { routing, type Locale } from "@/i18n/routing";

export async function SolutionDetailV2({
  solution,
  locale = routing.defaultLocale,
}: {
  solution: SolutionPage;
  locale?: Locale;
}) {
  const t = await getTranslations({ locale, namespace: "Solution" });
  const tc = await getTranslations({ locale, namespace: "Common" });
  const name = solution.name;
  const rich = (key: Parameters<typeof t.rich>[0]) =>
    t.rich(key, { br: () => <br />, span: (chunks) => <span>{chunks}</span> });
  const related = getSolutionPages(locale).filter((page) => page.slug !== solution.slug);

  return (
    <div className="v2" lang={locale}>
      <V2Header />
      <main className="v2-sd">
        <section className="v2-sd-hero" aria-labelledby="solution-title">
          <div className="v2-hero__grid" aria-hidden="true" />
          <div className="v2-hero__glow v2-hero__glow-a" aria-hidden="true" />
          <div className="v2-hero__glow v2-hero__glow-b" aria-hidden="true" />
          <div className="v2-wrap v2-sd-hero__inner">
            <div>
              <p className="v2-kicker">
                <span>{t("kicker")}</span>
                {solution.category}
              </p>
              <h1 id="solution-title">
                {solution.title}
                <em>{solution.titleAccent}</em>
              </h1>
              <p className="v2-sd-hero__sub">{solution.sub}</p>
              <div className="v2-actions">
                <Link href={demoPath} className="v2-btn v2-btn-light">
                  {tc("bookDemo")}
                  <CalendarDays size={16} strokeWidth={1.75} aria-hidden="true" />
                </Link>
                <Link href={solution.product.href} className="v2-btn v2-btn-ghost">
                  {solution.product.label}
                  <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
              <ul className="v2-sd-pills">
                {solution.pills.map((pill) => (
                  <li key={pill}>{pill}</li>
                ))}
              </ul>
            </div>

            <figure className="v2-sd-shift" aria-label={t("shiftLabel", { name })}>
              <div className="v2-sd-shift__panel is-before">
                <p>{t("without", { name })}</p>
                <ul>
                  {solution.without.map((item) => (
                    <li key={item}>
                      <X size={14} strokeWidth={2} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="v2-sd-shift__divider" aria-hidden="true">
                <span>
                  <ArrowRight size={14} strokeWidth={2} />
                </span>
              </div>
              <div className="v2-sd-shift__panel is-after">
                <p>{t("with", { name })}</p>
                <ul>
                  {solution.with.map((item) => (
                    <li key={item}>
                      <Check size={14} strokeWidth={2.25} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </figure>
          </div>
        </section>

        <section className="v2-section v2-sd-challenge" id="challenge">
          <div className="v2-wrap">
            <SectionHead
              eyebrow={t("challenge.eyebrow")}
              title={rich("challenge.title")}
              lead={t("challenge.lead", { name })}
            />
            <div className="v2-sd-challenge__grid">
              {solution.challenges.map((challenge) => (
                <article key={challenge.title}>
                  <span className="v2-sd-tile is-warn">
                    <LucideIcon name={challenge.icon} size={18} />
                  </span>
                  <h3>{challenge.title}</h3>
                  <p>{challenge.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="v2-section v2-sd-steps" id="how-it-works">
          <div className="v2-wrap">
            <div className="v2-head is-center is-light">
              <div>
                <p className="v2-eyebrow is-light">{t("steps.eyebrow")}</p>
                <h2>{rich("steps.title")}</h2>
              </div>
            </div>
            <ol className="v2-sd-steps__list">
              {solution.steps.map((step, index) => (
                <li key={step.title}>
                  <span className="v2-sd-steps__node">{`0${index + 1}`}</span>
                  <small>{step.tag}</small>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="v2-section v2-section--white v2-sd-caps" id="capabilities">
          <div className="v2-wrap">
            <SectionHead
              eyebrow={t("capabilities.eyebrow")}
              title={rich("capabilities.title")}
              lead={t("capabilities.lead", { name })}
            />
            <div className="v2-sd-caps__layout">
              <div className="v2-sd-caps__visual">
                <FlowDiagram spec={solution.flow} tag={t("capabilities.flowTag", { name })} />
              </div>
              <div>
                <ul className="v2-sd-caps__list">
                  {solution.capabilities.map((capability) => (
                    <li key={capability.title} id={capability.id}>
                      <span className="v2-sd-tile">
                        <LucideIcon name={capability.icon} size={17} />
                      </span>
                      <span>
                        <strong>{capability.title}</strong>
                        <small>{capability.text}</small>
                      </span>
                    </li>
                  ))}
                </ul>
                <Link href={solution.product.href} className="v2-sd-caps__more">
                  {solution.product.label}
                  <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="v2-section v2-sd-roles" id="teams">
          <div className="v2-wrap">
            <SectionHead
              eyebrow={t("roles.eyebrow")}
              title={rich("roles.title")}
              lead={t("roles.lead")}
            />
            <div className="v2-sd-roles__grid">
              {solution.roles.map((role) => (
                <article key={role.title}>
                  <span className="v2-sd-tile">
                    <LucideIcon name={role.icon} size={18} />
                  </span>
                  <h3>{role.title}</h3>
                  <p>{role.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="v2-section v2-section--white v2-sd-related" id="related">
          <div className="v2-wrap">
            <SectionHead
              eyebrow={t("related.eyebrow")}
              title={rich("related.title")}
              lead={t("related.lead")}
            />
            <ul className="v2-sd-related__grid">
              {related.map((page) => (
                <li key={page.slug}>
                  <Link href={`/solutions/${page.slug}`}>
                    <small>{page.category}</small>
                    <strong>{page.name}</strong>
                    <span>{page.tagline}</span>
                    <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="v2-section v2-cta">
          <div className="v2-wrap">
            <article>
              <div className="v2-cta__orbit v2-cta__orbit--lg" aria-hidden="true" />
              <div className="v2-cta__orbit v2-cta__orbit--sm" aria-hidden="true" />
              <div className="v2-cta__glow" aria-hidden="true" />
              <div className="v2-cta__body">
                <p className="v2-eyebrow is-light">{tc("letsTalk")}</p>
                <h2>
                  {t.rich("cta.title", {
                    name,
                    br: () => <br />,
                    span: (chunks) => <span>{chunks}</span>,
                  })}
                </h2>
                <p>{t("cta.copy")}</p>
                <div className="v2-actions">
                  <Link href={demoPath} className="v2-btn v2-btn-light">
                    {tc("bookDemo")}
                    <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                  <Link href={solution.product.href} className="v2-btn v2-btn-ghost">
                    {solution.product.label}
                    <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <ul className="v2-cta__proof">
                <li>
                  <strong>{tc("proof.demo.title")}</strong>
                  <span>{tc("proof.demo.copy")}</span>
                </li>
                <li>
                  <strong>{t("cta.queue.title")}</strong>
                  <span>{t("cta.queue.copy")}</span>
                </li>
                <li>
                  <strong>{tc("proof.soc2.title")}</strong>
                  <span>{tc("proof.soc2.copy")}</span>
                </li>
              </ul>
            </article>
          </div>
        </section>
      </main>
      <V2Footer locale={locale} />
    </div>
  );
}
