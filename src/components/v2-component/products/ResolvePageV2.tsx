import type { ReactNode } from "react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, GitMerge, UserCheck } from "lucide-react";
import { LucideIcon } from "@/components/LucideIcon";
import { SectionHead } from "@/components/v2-component/booking/PartnerPageV2";
import { V2Footer } from "@/components/v2-component/chrome/V2Footer";
import { V2Header } from "@/components/v2-component/chrome/V2Header";
import { getProduct, SHOW_MCP_SECURITY } from "@/content/products-data";
import { productOverviewMeta } from "@/content/products-overview";
import {
  getAthenaModuleGroups,
  getResolveCapabilities,
  getWorkflowSteps,
} from "@/content/solutions-data";
import { Link } from "@/i18n/navigation";
import { demoPath } from "@/lib/site";
import { TriageLayerSection } from "@/components/v2-component/home/TriageLayerSection";
import "../home/home.css";
import "./resolve-page.css";
import { routing, type Locale } from "@/i18n/routing";


const scanners = [
  { name: "Snyk", logo: "/assets/integration-tools/snyk.svg" },
  { name: "Semgrep", logo: "/assets/integration-tools/semgrep.jpeg" },
  { name: "SonarQube", logo: "/assets/integration-tools/sonarqube.svg" },
  { name: "GitHub", logo: "/assets/integration-tools/github.svg" },
  { name: "Wiz", logo: "/assets/integration-tools/wiz.jpeg" },
  { name: "Socket", logo: "/assets/integration-tools/socket.svg" },
  { name: "Aikido", logo: "/assets/integration-tools/aikido.svg" },
  { name: "Cloudflare", logo: "/assets/integration-tools/cloudflare.svg" },
];

const resolveCardAnchors = [
  "scanner-ingestion",
  "correlation",
  "asset-weight",
  "prioritization",
  "human-approval",
];

function Logo({ name, logo }: { name: string; logo: string }) {
  return (
    <li>
      <Image src={logo} alt="" width={16} height={16} />
      {name}
    </li>
  );
}

export async function ResolvePageV2({ locale = routing.defaultLocale }: { locale?: Locale }) {
  const t = await getTranslations({ locale, namespace: "Resolve" });
  const tc = await getTranslations({ locale, namespace: "Common" });
  const [ingestion, ...resolveCards] = getResolveCapabilities(locale);
  const workflowSteps = getWorkflowSteps(locale);
  const athenaModuleGroups = getAthenaModuleGroups(locale);
  const richTitle = {
    br: () => <br />,
    span: (chunks: ReactNode) => <span>{chunks}</span>,
  };

  const heroAgents = [
    { label: "Agentic Code Analysis", icon: "code" },
    { label: "Agentic DAST", icon: "radar" },
    { label: "Agentic WAF", icon: "shield" },
    { label: SHOW_MCP_SECURITY ? "API & MCP" : "API Security", icon: "webhook" },
    { label: t("board.cloud"), icon: "cloud" },
  ];

  const heroQueue = [
    { label: "SQLi · /api/orders", tone: "is-critical" },
    { label: t("board.publicBucket"), tone: "is-critical" },
    { label: "BOLA · /v2/users", tone: "is-high" },
  ];

  return (
    <div className="v2" lang={locale}>
      <V2Header />
      <main className="v2-sol">
        <section className="v2-sol-hero" aria-labelledby="solutions-title">
          <div className="v2-hero__grid" aria-hidden="true" />
          <div className="v2-hero__glow v2-hero__glow-a" aria-hidden="true" />
          <div className="v2-hero__glow v2-hero__glow-b" aria-hidden="true" />
          <div className="v2-wrap v2-sol-hero__inner">
            <div>
              <p className="v2-kicker">
                <span>{t("hero.kicker")}</span>
                Axiler Resolve
              </p>
              <h1 id="solutions-title">
                {t("hero.title")}
                <em>{t("hero.titleEm")}</em>
              </h1>
              <p className="v2-sol-hero__sub">
                {t("hero.sub")}
              </p>
              <div className="v2-actions">
                <Link href={demoPath} className="v2-btn v2-btn-light">
                  {tc("bookDemo")}
                  <CalendarDays size={16} strokeWidth={1.75} aria-hidden="true" />
                </Link>
                <Link href="#platform" className="v2-btn v2-btn-ghost">
                  {t("hero.seeWorkflow")}
                  <ArrowDown size={16} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <figure className="v2-sol-board" aria-label={t("board.aria")}>
              <div className="v2-sol-board__bar">
                <span className="v2-sol-board__dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span>{t("board.label")}</span>
                <b>{t("board.synced")}</b>
              </div>
              <div className="v2-sol-board__body">
                <div className="v2-sol-board__sources">
                  <p>{t("board.agents")}</p>
                  <ul>
                    {heroAgents.map((agent) => (
                      <li key={agent.label}>
                        <LucideIcon name={agent.icon} size={13} />
                        {agent.label}
                      </li>
                    ))}
                  </ul>
                  <p>{t("board.thirdParty")}</p>
                  <ul>
                    <li className="is-tools">
                      <span>
                        <Image src={scanners[0].logo} alt="" width={14} height={14} />
                        Snyk
                      </span>
                      <span>
                        <Image src={scanners[1].logo} alt="" width={14} height={14} />
                        Semgrep
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="v2-sol-board__bus" aria-hidden="true" />
                <div className="v2-sol-board__resolve">
                  <span className="v2-sol-board__icon">
                    <GitMerge size={18} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h2>Resolve</h2>
                  <small>{t("board.steps")}</small>
                  <ol>
                    {heroQueue.map((item, index) => (
                      <li key={item.label} className={item.tone}>
                        <span>{`0${index + 1}`}</span>
                        {item.label}
                      </li>
                    ))}
                  </ol>
                  <p>
                    <UserCheck size={14} strokeWidth={1.75} aria-hidden="true" />
                    {t("board.humanApproval")}
                  </p>
                </div>
              </div>
            </figure>
          </div>
        </section>

        <section className="v2-section v2-sol-resolve" id="resolve">
          <div className="v2-wrap">
            <SectionHead
              eyebrow="Axiler Resolve"
              title={t.rich("resolve.title", richTitle)}
              lead={t("resolve.lead")}
            />
            <div className="v2-sol-caps">
              <article className="is-feature" id={resolveCardAnchors[0]}>
                <span className="v2-sol-tile">
                  <LucideIcon name={ingestion.icon} size={18} />
                </span>
                <h3>{ingestion.title}</h3>
                <p>{t("resolve.ingestionCopy")}</p>
                <ul className="v2-sol-logos">
                  {scanners.map((scanner) => (
                    <Logo key={scanner.name} {...scanner} />
                  ))}
                </ul>
              </article>
              {resolveCards.map((card, index) => (
                <article key={card.title} id={resolveCardAnchors[index + 1]}>
                  <span className="v2-sol-tile">
                    <LucideIcon name={card.icon} size={18} />
                  </span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <TriageLayerSection locale={locale} />

        <section className="v2-section v2-sol-steps" id="platform">
          <div className="v2-wrap">
            <div className="v2-head is-center is-light">
              <div>
                <p className="v2-eyebrow is-light">{t("steps.eyebrow")}</p>
                <h2>{t.rich("steps.title", richTitle)}</h2>
              </div>
            </div>
            <ol className="v2-sol-steps__list">
              {workflowSteps.map((step) => (
                <li key={step.num}>
                  <strong>{step.num}</strong>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="v2-section v2-section--white v2-sol-modules" id="athena">
          <div className="v2-wrap">
            <SectionHead
              eyebrow={t("modules.eyebrow")}
              title={t.rich("modules.title", richTitle)}
              lead={t("modules.lead")}
            />
            <div className="v2-sol-groups">
              {athenaModuleGroups.map((group) => (
                <article key={group.title}>
                  <p className="v2-sol-groups__label">{group.title}</p>
                  <p className="v2-sol-groups__desc">{group.description}</p>
                  <ul>
                    {group.slugs.map((slug) => {
                      const product = getProduct(slug, locale);
                      if (!product) return null;
                      return (
                        <li key={slug}>
                          <Link href={`/products/${slug}`}>
                            <span className="v2-sol-tile">
                              <LucideIcon name={productOverviewMeta[slug]?.icon ?? "sparkles"} size={16} />
                            </span>
                            <span>
                              <strong>{product.name}</strong>
                              <small>{product.tagline}</small>
                            </span>
                            <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              ))}
            </div>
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
                <h2>{t.rich("cta.title", richTitle)}</h2>
                <p>{t("cta.copy")}</p>
                <div className="v2-actions">
                  <Link href={demoPath} className="v2-btn v2-btn-light">
                    {tc("bookDemo")}
                    <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                  <Link href="/products/agentic-waf" className="v2-btn v2-btn-ghost">
                    {tc("exploreSuite")}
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
                  <strong>{tc("proof.review.title")}</strong>
                  <span>{tc("proof.review.copy")}</span>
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
