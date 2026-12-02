import { ArrowRight, ArrowUpRight, Ban, CircleCheck, Info, Layers } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { LucideIcon } from "@/components/LucideIcon";
import { ProductBrowserFrame } from "@/components/products/ProductBrowserFrame";
import { V2Footer } from "@/components/v2-component/chrome/V2Footer";
import { V2Header } from "@/components/v2-component/chrome/V2Header";
import type { ProductLandingContent } from "@/content/product-landing";
import { getProductFlows } from "@/content/product-landing";
import type { ProductFlows } from "@/content/product-landing/flows";
import type { ProductLandingFeature } from "@/content/product-landing/types";
import { getProducts, type Product } from "@/content/products-data";
import { Link } from "@/i18n/navigation";
import { demoPath } from "@/lib/site";
import "../home/home.css";
import "@/components/products/ProductBrowserFrame.css";
import { FlowDiagram } from "./FlowDiagram";
import "./product-page.css";
import { routing, type Locale } from "@/i18n/routing";

function Check() {
  return <CircleCheck size={16} strokeWidth={1.75} aria-hidden="true" />;
}

function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="v2-pd-bullets">
      {items.map((item) => (
        <li key={item}>
          <Check />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function FeatureMedia({
  flows,
  feature,
  tag,
}: {
  flows: ProductFlows | undefined;
  feature: ProductLandingFeature;
  tag: string;
}) {
  const flow = feature.anchor ? flows?.features[feature.anchor] : undefined;
  if (flow) return <FlowDiagram spec={flow} tag={tag} />;
  if (feature.image) {
    return (
      <ProductBrowserFrame
        title={feature.eyebrow}
        imageSrc={feature.image}
        imageAlt={feature.imageAlt ?? feature.title}
      />
    );
  }
  return null;
}

/** Splits "Agentic WAF," into the white lead and keeps the highlight on its own line. */
function HeroTitle({ content }: { content: ProductLandingContent }) {
  return (
    <h1>
      {content.heroTitle}
      {content.heroHighlight ? <em>{content.heroHighlight}</em> : null}
    </h1>
  );
}

export async function ProductPageV2({
  product,
  content,
  locale = routing.defaultLocale,
}: {
  product: Product;
  content: ProductLandingContent;
  locale?: Locale;
}) {
  const {
    sastCorrelation: correlation,
    agentGate: gate,
    crawlerProtection: crawler,
    highlightSection: highlight,
  } = content;
  const t = await getTranslations({ locale, namespace: "Product" });
  const common = await getTranslations({ locale, namespace: "Common" });
  const flows = getProductFlows(product.slug, locale);
  const heroFlow = flows?.hero;

  return (
    <div className="v2" lang={locale}>
      <V2Header />
      <main className="v2-pd">
        <section className="v2-pd-hero">
          <div className="v2-hero__grid" aria-hidden="true" />
          <div className="v2-hero__glow v2-hero__glow-a" aria-hidden="true" />
          <div className="v2-hero__glow v2-hero__glow-b" aria-hidden="true" />
          <div className="v2-wrap v2-pd-hero__inner">
            <div className="v2-pd-hero__copy">
              <p className="v2-kicker">
                <span>{t("kicker")}</span>
                {content.heroEyebrow}
              </p>
              <HeroTitle content={content} />
              <p className="v2-pd-hero__sub">{content.heroDescription}</p>
              <div className="v2-actions">
                <Link href={product.ctaHref} className="v2-btn v2-btn-light">
                  {product.cta}
                  <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                </Link>
                <Link href={demoPath} className="v2-btn v2-btn-ghost">
                  {common("bookDemo")}
                  <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
              <ul className="v2-pd-pills">
                {content.pills.map((pill) => (
                  <li key={pill.label}>
                    <span>
                      {pill.icon ? <LucideIcon name={pill.icon} size={14} /> : null}
                      {pill.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="v2-pd-hero__visual">
              {heroFlow ? (
                <FlowDiagram spec={heroFlow} tag={t("flowTag", { product: product.name })} />
              ) : content.heroImage ? (
                <ProductBrowserFrame
                  title={t("dashboard")}
                  imageSrc={content.heroImage}
                  imageAlt={content.heroImageAlt ?? product.name}
                  priority
                />
              ) : null}
            </div>
          </div>
        </section>

        {content.stats?.length ? (
          <section className="v2-pd-stats">
            <div className="v2-wrap">
              <dl className="v2-pd-stats__band">
                {content.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt>{stat.value}</dt>
                    <dd>{stat.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        ) : null}

        <section className="v2-section v2-section--white v2-pd-features">
          <div className="v2-wrap">
            <div className="v2-pd-head">
              <p className="v2-eyebrow">{t("capabilities")}</p>
              <h2>{t("whatItDoes", { product: product.name })}</h2>
            </div>
            {content.features.map((feature, index) => (
              <article
                key={feature.title}
                id={feature.anchor}
                className={`v2-pd-feature${index % 2 ? " is-reverse" : ""}`}
              >
                <div className="v2-pd-feature__text">
                  <p className="v2-eyebrow">{feature.eyebrow}</p>
                  <h3>{feature.title}</h3>
                  <p className="v2-pd-lead">{feature.description}</p>
                  {feature.bullets?.length ? <Bullets items={feature.bullets} /> : null}
                </div>
                <div className="v2-pd-feature__media">
                  <FeatureMedia
                    flows={flows}
                    feature={feature}
                    tag={t("featureTag", { product: product.name, feature: feature.eyebrow })}
                  />
                </div>
              </article>
            ))}
          </div>
        </section>

        {highlight ? (
          <section className="v2-section v2-pd-highlight" id={highlight.anchor}>
            <div className="v2-wrap v2-pd-split">
              <div>
                {highlight.badge ? <p className="v2-pd-badge">{highlight.badge}</p> : null}
                <p className="v2-eyebrow">{highlight.eyebrow}</p>
                <h2 className="v2-pd-h2">{highlight.title}</h2>
                <p className="v2-pd-lead">{highlight.description}</p>
                <Bullets items={highlight.bullets} />
                {highlight.tags?.map((group) => (
                  <div key={group.label} className="v2-pd-tags">
                    <p>{group.label}</p>
                    <ul>
                      {group.items.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <ProductBrowserFrame
                title={highlight.eyebrow}
                imageSrc={highlight.image}
                imageAlt={highlight.imageAlt}
              />
            </div>
          </section>
        ) : null}

        {correlation ? (
          <section className="v2-section v2-section--white v2-pd-corr" id={correlation.anchor}>
            <div className="v2-wrap">
              <div className="v2-pd-head">
                <p className="v2-eyebrow">{correlation.eyebrow}</p>
                <h2>{correlation.title}</h2>
                <p className="v2-pd-lead">{correlation.description}</p>
              </div>
              <div className="v2-pd-corr__ends">
                {[correlation.wafEnd, correlation.sastEnd].map((end, index) => (
                  <article key={end.title} className={index ? "is-code" : "is-runtime"}>
                    <span className="v2-pd-tile" aria-hidden="true">
                      <LucideIcon name={index ? "code-2" : "shield-check"} size={20} />
                    </span>
                    <h3>{end.title}</h3>
                    <p>{end.description}</p>
                  </article>
                ))}
              </div>
              <div className="v2-pd-corr__steps">
                {correlation.steps.map((step) => (
                  <article key={step.title}>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                    <ProductBrowserFrame
                      title={step.image.title ?? step.title}
                      imageSrc={step.image.src}
                      imageAlt={step.image.alt ?? step.title}
                      imageWidth={step.image.width}
                      imageHeight={step.image.height}
                    />
                  </article>
                ))}
              </div>
              <div className="v2-pd-corr__foot">
                <p>
                  <Info size={14} strokeWidth={1.75} aria-hidden="true" />
                  {correlation.requirement}
                </p>
                <Link href={correlation.ctaHref} className="v2-pd-link">
                  {correlation.ctaLabel}
                  <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>
        ) : null}

        {gate ? (
          <section className="v2-section v2-pd-gate" id={gate.anchor}>
            <div className="v2-wrap">
              <header className="v2-pd-gate__head">
                <p className="v2-eyebrow">{gate.eyebrow}</p>
                <h2 className="v2-pd-h2">{gate.title}</h2>
                <p>{gate.description}</p>
              </header>
              <div className="v2-pd-gate__board">
                <article className="v2-pd-gate__pane">
                  <header>{gate.agentName}</header>
                  <div className="v2-pd-gate__glass" aria-hidden="true">
                    <i />
                  </div>
                  <p>“{gate.agentLine}”</p>
                </article>
                <div className="v2-pd-gate__stop">
                  <p className="v2-pd-gate__product">{gate.product}</p>
                  <span>{gate.code}</span>
                  <strong>{gate.status}</strong>
                  <em>{gate.gateDetail}</em>
                </div>
                <article className="v2-pd-gate__pane v2-pd-gate__pane--dim">
                  <header>{gate.appName}</header>
                  <div className="v2-pd-gate__ui" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <p>{gate.appDetail}</p>
                </article>
              </div>
              <p className="v2-pd-gate__also">{gate.also}</p>
              <p className="v2-pd-gate__decision">{gate.decision}</p>
            </div>
          </section>
        ) : null}

        {crawler ? (
          <section className="v2-section v2-section--white v2-pd-crawler" id={crawler.anchor}>
            <div className="v2-wrap v2-pd-split">
              <div>
                <p className="v2-eyebrow">{crawler.eyebrow}</p>
                <h2 className="v2-pd-h2">{crawler.title}</h2>
                <p className="v2-pd-lead">{crawler.description}</p>
                <Bullets items={crawler.bullets} />
              </div>
              <div className="v2-pd-bots">
                <div>
                  <p className="v2-pd-chip is-blocked">{t("blocked")}</p>
                  <ul>
                    {crawler.blocked.map((bot) => (
                      <li key={bot}>
                        <Ban size={15} strokeWidth={1.75} aria-hidden="true" />
                        {bot}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="v2-pd-chip is-allowed">{t("allowed")}</p>
                  <ul>
                    {crawler.allowed.map((bot) => (
                      <li key={bot}>
                        <CircleCheck size={15} strokeWidth={1.75} aria-hidden="true" />
                        {bot}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        ) : null}

        <section className="v2-section v2-pd-threats">
          <div className="v2-wrap">
            <div className="v2-pd-head">
              <p className="v2-eyebrow">{content.threatsEyebrow}</p>
              <h2>{content.threatsTitle}</h2>
            </div>
            <ul className="v2-pd-threats__grid">
              {content.threats.map((threat) => (
                <li key={threat.title} id={threat.anchor}>
                  <span className="v2-pd-tile" aria-hidden="true">
                    <LucideIcon name={threat.icon} size={20} />
                  </span>
                  <h3>{threat.title}</h3>
                  <p>{threat.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="v2-section v2-section--white v2-pd-suite">
          <div className="v2-wrap v2-pd-suite__inner">
            <div>
              <p className="v2-eyebrow">{content.suiteEyebrow}</p>
              <h2>{content.suiteTitle}</h2>
              <p className="v2-pd-lead">{content.suiteDescription}</p>
            </div>
            <ul className="v2-pd-mods">
              {getProducts(locale).map((module) => (
                <li key={module.slug}>
                  <Link
                    href={`/products/${module.slug}`}
                    className={module.slug === product.slug ? "is-current" : undefined}
                    aria-current={module.slug === product.slug ? "page" : undefined}
                  >
                    <LucideIcon name="sparkles" size={18} />
                    <span>{module.name}</span>
                    <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/solutions#resolve" className="is-resolve">
                  <Layers size={18} strokeWidth={1.75} aria-hidden="true" />
                  <span>Axiler Resolve</span>
                  <em>{t("triage")}</em>
                </Link>
              </li>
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
                <p className="v2-eyebrow is-light">{common("letsTalk")}</p>
                <h2>
                  {product.cta}
                  <br />
                  <span>{common("withAthena")}</span>
                </h2>
                <p>
                  {content.ctaSubtext ?? t("ctaSubtext")}
                </p>
                <div className="v2-actions">
                  <Link href={demoPath} className="v2-btn v2-btn-light">
                    {common("bookDemo")}
                    <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                  <Link href="/solutions" className="v2-btn v2-btn-ghost">
                    {common("exploreSuite")}
                    <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <ul className="v2-cta__proof">
                {(["demo", "review", "soc2"] as const).map((key) => (
                  <li key={key}>
                    <strong>{common(`proof.${key}.title`)}</strong>
                    <span>{common(`proof.${key}.copy`)}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>
      </main>
      <V2Footer locale={locale} />
    </div>
  );
}
