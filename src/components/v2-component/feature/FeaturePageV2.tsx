import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { ArrowRight, ArrowUpRight, CircleCheck } from "lucide-react";
import { ClientEffects } from "@/components/ClientEffects";
import { HomeMetrics } from "@/components/feature/HomeMetrics";
import { Integrations } from "@/components/Integrations";
import { V2Footer } from "@/components/v2-component/chrome/V2Footer";
import { V2Header } from "@/components/v2-component/chrome/V2Header";
import { getProducts, SHOW_MCP_SECURITY } from "@/content/products-data";
import { Link } from "@/i18n/navigation";
import { demoPath } from "@/lib/site";
import "../home/home.css";
import "@/components/feature/HomeMetrics.css";
import "./feature-page-v2.css";
import { routing, type Locale } from "@/i18n/routing";

type FeatureModule = {
  num: string;
  slug: string;
  title: string;
  highlight: string;
  highlightClass: "is-sky" | "is-green" | "is-amber" | "is-navy";
  reverse?: boolean;
  description: string;
  bullets: string[];
  panel: ReactNode;
};

function Check() {
  return <CircleCheck size={16} strokeWidth={1.75} aria-hidden="true" />;
}

const kw = (chunks: ReactNode) => <span className="kw">{chunks}</span>;

export async function FeaturePageV2({ locale = routing.defaultLocale }: { locale?: Locale }) {
  const t = await getTranslations({ locale, namespace: "Feature" });
  const common = await getTranslations({ locale, namespace: "Common" });
  const products = getProducts(locale);

  const modules: FeatureModule[] = [
    {
      num: t("modules.sast.num"),
      slug: "agentic-code-analysis",
      title: "Agentic Code Analysis",
      highlight: t("modules.sast.highlight"),
      highlightClass: "is-sky",
      description: t("modules.sast.description"),
      bullets: t.raw("modules.sast.bullets") as string[],
      panel: (
        <>
          <div className="v2-ft-panel__label">{t("modules.sast.panel.label")}</div>
          <div className="v2-ft-row">
            <div>
              <div className="v2-ft-sev is-crit">{t("modules.sast.panel.sqliSev")}</div>
              <div className="v2-ft-row__body">{t.rich("modules.sast.panel.sqliBody", { kw })}</div>
              <div className="v2-ft-row__meta">{t("modules.sast.panel.sqliMeta")}</div>
            </div>
          </div>
          <div className="v2-ft-row">
            <div>
              <div className="v2-ft-sev is-high">{t("modules.sast.panel.secretsSev")}</div>
              <div className="v2-ft-row__body">
                {t.rich("modules.sast.panel.secretsBody", { kw })}
              </div>
            </div>
          </div>
        </>
      ),
    },
    {
      num: t("modules.dast.num"),
      slug: "agentic-dast",
      title: "Agentic DAST",
      highlight: t("modules.dast.highlight"),
      highlightClass: "is-green",
      reverse: true,
      description: t("modules.dast.description"),
      bullets: t.raw("modules.dast.bullets") as string[],
      panel: (
        <>
          <div className="v2-ft-panel__label">{t("modules.dast.panel.label")}</div>
          <div className="v2-ft-row">
            <div>
              <div className="v2-ft-row__body">{t.rich("modules.dast.panel.loginBody", { kw })}</div>
              <div className="v2-ft-row__meta">{t("modules.dast.panel.loginMeta")}</div>
            </div>
            <span className="v2-ft-badge is-crit">{t("modules.dast.panel.loginBadge")}</span>
          </div>
          <div className="v2-ft-row">
            <div>
              <div className="v2-ft-row__body">{t.rich("modules.dast.panel.adminBody", { kw })}</div>
            </div>
            <span className="v2-ft-badge is-ok">{t("modules.dast.panel.adminBadge")}</span>
          </div>
        </>
      ),
    },
    {
      num: t("modules.waf.num"),
      slug: "agentic-waf",
      title: "Agentic WAF",
      highlight: t("modules.waf.highlight"),
      highlightClass: "is-sky",
      description: t("modules.waf.description"),
      bullets: t.raw("modules.waf.bullets") as string[],
      panel: (
        <>
          <div className="v2-ft-panel__label">{t("modules.waf.panel.label")}</div>
          <div className="v2-ft-row">
            <div>
              <div className="v2-ft-row__body">{t.rich("modules.waf.panel.lfiBody", { kw })}</div>
              <div className="v2-ft-row__meta">{t("modules.waf.panel.lfiMeta")}</div>
            </div>
            <span className="v2-ft-badge is-crit">{t("modules.waf.panel.blocked")}</span>
          </div>
          <div className="v2-ft-row">
            <div>
              <div className="v2-ft-row__body">{t.rich("modules.waf.panel.botBody", { kw })}</div>
            </div>
            <span className="v2-ft-badge is-high">{t("modules.waf.panel.blocked")}</span>
          </div>
        </>
      ),
    },
    {
      num: t("modules.api.num"),
      slug: "api-security",
      title: SHOW_MCP_SECURITY ? "API & MCP Security" : "API Security",
      highlight: t("modules.api.highlight"),
      highlightClass: "is-amber",
      reverse: true,
      description: SHOW_MCP_SECURITY
        ? t("modules.api.descriptionMcp")
        : t("modules.api.description"),
      bullets: (SHOW_MCP_SECURITY
        ? t.raw("modules.api.bulletsMcp")
        : t.raw("modules.api.bullets")) as string[],
      panel: (
        <>
          <div className="v2-ft-panel__label">{t("modules.api.panel.label")}</div>
          <div className="v2-ft-row">
            <div>
              <div className="v2-ft-row__body">{t.rich("modules.api.panel.shadowBody", { kw })}</div>
              <div className="v2-ft-row__meta">{t("modules.api.panel.shadowMeta")}</div>
            </div>
          </div>
          {SHOW_MCP_SECURITY ? (
            <div className="v2-ft-row">
              <div>
                <div className="v2-ft-row__body">{t.rich("modules.api.panel.mcpBody", { kw })}</div>
              </div>
            </div>
          ) : (
            <div className="v2-ft-row">
              <div>
                <div className="v2-ft-row__body">
                  {t.rich("modules.api.panel.zombieBody", { kw })}
                </div>
              </div>
            </div>
          )}
        </>
      ),
    },
    {
      num: t("modules.cloud.num"),
      slug: "agentic-cloud-security",
      title: "Agentic Cloud Security",
      highlight: t("modules.cloud.highlight"),
      highlightClass: "is-navy",
      description: t("modules.cloud.description"),
      bullets: t.raw("modules.cloud.bullets") as string[],
      panel: (
        <>
          <div className="v2-ft-panel__label">{t("modules.cloud.panel.label")}</div>
          <div className="v2-ft-row">
            <div>
              <div className="v2-ft-row__body">
                {t.rich("modules.cloud.panel.bucketBody", { kw })}
              </div>
              <div className="v2-ft-row__meta">{t("modules.cloud.panel.bucketMeta")}</div>
            </div>
          </div>
          <div className="v2-ft-row">
            <div>
              <div className="v2-ft-row__body">{t.rich("modules.cloud.panel.iamBody", { kw })}</div>
            </div>
          </div>
        </>
      ),
    },
  ];
  const resolveBullets = t.raw("resolve.bullets") as string[];

  return (
    <div className="v2" lang={locale}>
      <V2Header />
      <main className="v2-ft">
        <section className="v2-ft-hero">
          <div className="v2-hero__grid" aria-hidden="true" />
          <div className="v2-hero__glow v2-hero__glow-a" aria-hidden="true" />
          <div className="v2-hero__glow v2-hero__glow-b" aria-hidden="true" />
          <div className="v2-wrap v2-ft-hero__inner">
            <p className="v2-kicker">
              <span>{t("hero.kickerLabel")}</span>
              {t("hero.kicker")}
            </p>
            <h1>
              {t.rich("hero.title", {
                br: () => <br />,
                em: (chunks) => <em>{chunks}</em>,
              })}
            </h1>
            <p className="v2-ft-hero__sub">
              {SHOW_MCP_SECURITY ? t("hero.subMcp") : t("hero.sub")}
            </p>
            <div className="v2-actions v2-ft-hero__actions">
              <Link href={demoPath} className="v2-btn v2-btn-light">
                {common("bookDemo")}
                <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <Link href="/products/agentic-waf" className="v2-btn v2-btn-ghost">
                {common("exploreSuite")}
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <div className="v2-ft-metrics">
          <HomeMetrics
            items={(["agents", "resolve", "queue", "hitl"] as const).map((key) => ({
              value: t(`metrics.${key}.value`),
              label: t(`metrics.${key}.label`),
            }))}
          />
        </div>

        <section className="v2-section v2-section--white v2-ft-modules">
          <div className="v2-wrap">
            {modules.map((mod) => (
              <article
                key={mod.slug}
                className={`v2-ft-module${mod.reverse ? " is-reverse" : ""}`}
              >
                <div className="v2-ft-module__text">
                  <p className="v2-eyebrow">{mod.num}</p>
                  <h2>
                    {mod.title}:{" "}
                    <span className={`v2-ft-hl ${mod.highlightClass}`}>{mod.highlight}</span>
                  </h2>
                  <p className="v2-ft-lead">{mod.description}</p>
                  <ul className="v2-ft-bullets">
                    {mod.bullets.map((bullet) => (
                      <li key={bullet}>
                        <Check />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={`/products/${mod.slug}`} className="v2-ft-link">
                    {t("exploreModule", { title: mod.title })}
                    <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
                <div className="v2-ft-panel">{mod.panel}</div>
              </article>
            ))}

            <article className="v2-ft-module is-reverse">
              <div className="v2-ft-module__text">
                <p className="v2-eyebrow">{t("resolve.eyebrow")}</p>
                <h2>
                  Axiler Resolve:{" "}
                  <span className="v2-ft-hl is-navy">{t("resolve.highlight")}</span>
                </h2>
                <p className="v2-ft-lead">{t("resolve.lead")}</p>
                <ul className="v2-ft-bullets">
                  {resolveBullets.map((bullet) => (
                    <li key={bullet}>
                      <Check />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/solutions#resolve" className="v2-ft-link">
                  {t("resolve.link")}
                  <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
              <div className="v2-ft-panel">
                <div className="v2-ft-panel__label">{t("resolve.panel.label")}</div>
                <div className="v2-ft-row">
                  <div>
                    <div className="v2-ft-sev is-crit">{t("resolve.panel.firstSev")}</div>
                    <div className="v2-ft-row__body">{t("resolve.panel.firstBody")}</div>
                    <div className="v2-ft-row__meta">{t("resolve.panel.firstMeta")}</div>
                  </div>
                </div>
                <div className="v2-ft-row">
                  <div>
                    <div className="v2-ft-sev is-high">{t("resolve.panel.secondSev")}</div>
                    <div className="v2-ft-row__body">{t("resolve.panel.secondBody")}</div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="v2-section v2-ft-suite">
          <div className="v2-wrap">
            <div className="v2-ft-suite__head">
              <p className="v2-eyebrow">{t("suite.eyebrow")}</p>
              <h2>{t("suite.title")}</h2>
              <p>{t("suite.sub")}</p>
            </div>
            <div className="v2-ft-suite__links">
              {products.map((product) => (
                <Link key={product.slug} href={`/products/${product.slug}`} className="v2-ft-chip">
                  {product.name}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <div className="v2-ft-integrations">
          <Integrations
            labels={{
              eyebrow: t("integrations.eyebrow"),
              title: t("integrations.title"),
              sub: t("integrations.sub"),
              logoAlt: t.raw("integrations.logoAlt") as string,
            }}
          />
        </div>

        <section className="v2-section v2-cta">
          <div className="v2-wrap">
            <article>
              <div className="v2-cta__orbit v2-cta__orbit--lg" aria-hidden="true" />
              <div className="v2-cta__orbit v2-cta__orbit--sm" aria-hidden="true" />
              <div className="v2-cta__glow" aria-hidden="true" />
              <div className="v2-cta__body">
                <p className="v2-eyebrow is-light">{common("letsTalk")}</p>
                <h2>
                  {t.rich("cta.title", {
                    br: () => <br />,
                    span: (chunks) => <span>{chunks}</span>,
                  })}
                </h2>
                <p>{t("cta.copy")}</p>
                <div className="v2-actions">
                  <Link href={demoPath} className="v2-btn v2-btn-light">
                    {common("bookDemo")}
                    <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                  <Link href="/products/agentic-waf" className="v2-btn v2-btn-ghost">
                    {common("exploreSuite")}
                    <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <ul className="v2-cta__proof">
                <li>
                  <strong>5</strong>
                  <span>{t("cta.proofModules")}</span>
                </li>
                <li>
                  <strong>1</strong>
                  <span>{t("cta.proofQueue")}</span>
                </li>
                <li>
                  <strong>{common("proof.soc2.title")}</strong>
                  <span>{common("proof.soc2.copy")}</span>
                </li>
              </ul>
            </article>
          </div>
        </section>
      </main>
      <V2Footer locale={locale} />
      <ClientEffects />
    </div>
  );
}
