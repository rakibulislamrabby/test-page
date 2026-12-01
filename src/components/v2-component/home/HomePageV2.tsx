import type { ReactNode } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { ArrowRight, ArrowUpRight, Bug, Calendar, CalendarDays, Check, CircleCheck, Cloud, Code2, Link2, ListChecks, MapPin, Radar, RefreshCw, Settings, Shield, ShieldAlert, Unplug, UserCheck } from "lucide-react";
import { V2Footer } from "@/components/v2-component/chrome/V2Footer";
import { V2Header } from "@/components/v2-component/chrome/V2Header";
import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { demoPath } from "@/lib/site";
import { formatBlogDate, getMediumPosts } from "@/lib/medium-feed";
import { HeroVisualFrame } from "./HeroVisualFrame";
import { FaqList, QuotesPanel, WorkflowPanel } from "./HomeInteractive";
import { TriageLayerSection } from "./TriageLayerSection";
import { govware2026 } from "@/content/announcement";
import { govwareRecap } from "@/content/govware-recap";
import "./home.css";

const brands = [
  { name: "iFarmer", src: "/assets/brands/iframer.svg" },
  { name: "Rupali Bank", src: "/assets/brands/rupali_bank.png", invert: true },
  { name: "SkilledIn Green", src: "/assets/brands/skilled-in.svg" },
  { name: "Renata PLC", src: "/assets/brands/renata.svg" },
  { name: "Dekko", src: "/assets/brands/dekko.svg" },
  { name: "aamarPay", src: "/assets/brands/aamarpay.svg" },
  { name: "Bonotech", src: "/assets/brands/Bonotech.png", invert: true },
  { name: "Ditech", src: "/assets/brands/ditech.png", invert: true },
  { name: "Gustav", src: "/assets/brands/Gustav.png", invert: true },
  { name: "Olmo", src: "/assets/brands/Olmo.png", invert: true },
];

const tools = [
  ["Semgrep", "semgrep.jpeg"],
  ["Snyk", "snyk.svg"],
  ["Socket", "socket.svg"],
  ["SonarQube", "sonarqube.svg"],
  ["Aikido", "aikido.jpeg"],
  ["Cloudflare", "cloudflare.svg"],
  ["Wiz", "wiz.jpeg"],
  ["Corgea", "corgea.png"],
  ["GitHub", "github.svg"],
  ["GitLab", "gitlab.svg"],
  ["AWS", "aws.svg"],
  ["GCP", "gcp.svg"],
  ["Azure", "azure.jpeg"],
  ["Slack", "slack.svg"],
  ["Notion", "notion.svg"],
] as const;

const queues = ["SAST", "SCA", "WAF", "Cloud", "DAST", "API"];

const steps = [
  { index: "01", key: "connect", icon: Unplug },
  { index: "02", key: "sync", icon: RefreshCw },
  { index: "03", key: "rank", icon: ListChecks },
  { index: "04", key: "remediate", icon: CircleCheck },
] as const;

const richTags = {
  br: () => <br />,
  accent: (chunks: ReactNode) => <span>{chunks}</span>,
};

type HomeT = Awaited<ReturnType<typeof getTranslations<"Home">>>;

export async function HomePageV2({ locale = routing.defaultLocale }: { locale?: Locale }) {
  const t = await getTranslations({ locale, namespace: "Home" });
  const toolLoop = [...tools, ...tools];
  const brandLoop = [...brands, ...brands];
  const posts = await getMediumPosts(2);

  return (
    <div className="v2" lang={locale}>
      <V2Header />
      <main>
        <section className="v2-hero">
          <div className="v2-hero__glow v2-hero__glow-a" aria-hidden="true" />
          <div className="v2-hero__glow v2-hero__glow-b" aria-hidden="true" />
          <div className="v2-hero__grid" aria-hidden="true" />
          <div className="v2-wrap v2-hero__grid-copy">
            <div className="v2-hero__copy">
              <p className="v2-kicker">
                <span>{t("hero.badge")}</span>
                {t("hero.kicker")}
              </p>
              <h1>{t.rich("hero.title", richTags)}</h1>
              <p className="v2-hero__sub">{t("hero.sub")}</p>
              <div className="v2-actions">
                <Link href={demoPath} className="v2-btn v2-btn-light">
                  {t("hero.bookDemo")}
                  <Calendar size={16} />
                </Link>
                <a href="#how" className="v2-btn v2-btn-ghost">
                  {t("hero.seeHow")}
                  <ArrowRight size={16} />
                </a>
              </div>
              <ul className="v2-proof">
                <li><Check size={12} /> {t("hero.proof.card")}</li>
                <li><Check size={12} /> {t("hero.proof.review")}</li>
                <li><Check size={12} /> {t("hero.proof.soc2")}</li>
              </ul>
            </div>
            <HeroVisual t={t} />
          </div>
        </section>

        <section className="v2-section v2-logos">
          <div className="v2-wrap">
            <div className="v2-logos__head">
              <span>{t("logos.title")}</span>
              <i />
              <small>{t("logos.sub")}</small>
            </div>
            <div className="v2-marquee" aria-label={t("logos.aria")}>
              <div>
                {brandLoop.map((brand, index) => (
                  <img
                    key={`${brand.name}-${index}`}
                    src={brand.src}
                    alt={brand.name}
                    className={brand.invert ? "is-invert" : undefined}
                  />
                ))}
              </div>
            </div>
            <div className="v2-tools">
              <div>
                <strong>{t("logos.connect")}</strong>
                <span>{t("logos.connectSub")}</span>
              </div>
              <div className="v2-marquee v2-marquee--tools">
                <div>
                  {toolLoop.map(([name, file], index) => (
                    <img
                      key={`${name}-${index}`}
                      src={`/assets/integration-tools/${encodeURIComponent(file)}`}
                      alt={index < tools.length ? name : ""}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="v2-section">
          <div className="v2-wrap">
            <SectionHead
              eyebrow={t("problem.eyebrow")}
              title={t.rich("problem.title", richTags)}
              lead={t("problem.lead")}
            />
            <div className="v2-stats">
              <article>
                <NoiseField />
                <p className="is-red">{t("problem.overload.label")}</p>
                <h3>{t("problem.overload.title")}</h3>
                <p>{t("problem.overload.copy")}</p>
              </article>
              <article>
                <ToolScatter />
                <p className="is-amber">{t("problem.tools.label")}</p>
                <h3>{t("problem.tools.title")}</h3>
                <p>{t("problem.tools.copy")}</p>
              </article>
              <article>
                <TriagePipeline t={t} />
                <p className="is-sky">{t("problem.manual.label")}</p>
                <h3>{t("problem.manual.title")}</h3>
                <p>{t("problem.manual.copy")}</p>
              </article>
            </div>
          </div>
        </section>

        <section className="v2-section v2-section--white">
          <div className="v2-wrap">
            <SectionHead
              eyebrow={t("compare.eyebrow")}
              title={t.rich("compare.title", richTags)}
              center
            />
            <div className="v2-compare">
              <article className="v2-compare__old">
                <p>
                  <i />
                  {t("compare.without")}
                </p>
                <h3>{t("compare.oldTitle")}</h3>
                <strong>{t("compare.oldStrong")}</strong>
                <small>{t("compare.oldSmall")}</small>
                <div className="v2-inbox">
                  <div className="v2-inbox__head">
                    <span>{t("compare.source")}</span>
                    <span>{t("compare.reviewStatus")}</span>
                  </div>
                  {queues.map((name) => (
                    <div key={name} className="v2-inbox__row">
                      <b>{name}</b>
                      <i />
                      <em>{t("compare.review")}</em>
                    </div>
                  ))}
                </div>
                <ul>
                  {(["context", "triage", "verify"] as const).map((key, index) => (
                    <li key={key}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <div>
                        <strong>{t(`compare.oldPoints.${key}.title`)}</strong>
                        <p>{t(`compare.oldPoints.${key}.copy`)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
              <article className="v2-compare__new">
                <p>
                  <i />
                  {t("compare.with")}
                </p>
                <div className="v2-rank">
                  <div>
                    <span>01</span>
                    <strong>{t("compare.rank.sqli")} · /api/orders</strong>
                    <b>{t("severity.critical")}</b>
                  </div>
                  <div>
                    <span>02</span>
                    <strong>{t("compare.rank.bucket")} · billing-exports</strong>
                    <b>{t("severity.critical")}</b>
                  </div>
                  <div>
                    <span>03</span>
                    <strong>{t("compare.rank.bola")} · /v2/users/{"{id}"}</strong>
                    <b className="is-high">{t("severity.high")}</b>
                  </div>
                </div>
                <ul>
                  {(["queue", "context", "approval", "confirm"] as const).map((key) => (
                    <li key={key}>
                      <Check size={14} strokeWidth={2.4} />
                      <div>
                        <strong>{t(`compare.newPoints.${key}.title`)}</strong>
                        <p>{t(`compare.newPoints.${key}.copy`)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        <TriageLayerSection locale={locale} />

        <section className="v2-section" id="how">
          <div className="v2-wrap">
            <SectionHead
              eyebrow={t("how.eyebrow")}
              title={t.rich("how.title", richTags)}
              lead={t("how.lead")}
              center
            />
            <div className="v2-how">
              <i className="v2-how__line" aria-hidden="true" />
              <ol className="v2-steps">
                {steps.map((step) => {
                  const Icon = step.icon;
                  return (
                    <li key={step.index}>
                      <span className="v2-how__node" aria-hidden="true">
                        <Icon size={20} strokeWidth={1.75} />
                      </span>
                      <small>{t("how.step", { index: step.index })}</small>
                      <h3>{t(`how.steps.${step.key}.title`)}</h3>
                      <p>{t(`how.steps.${step.key}.copy`)}</p>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </section>

        <section className="v2-section v2-section--white">
          <div className="v2-wrap">
            <SectionHead
              eyebrow={t("workflows.eyebrow")}
              title={t.rich("workflows.title", richTags)}
              lead={t("workflows.lead")}
            />
            <WorkflowPanel />
          </div>
        </section>

        <section className="v2-section">
          <div className="v2-wrap">
            <SectionHead
              eyebrow={t("quotes.eyebrow")}
              title={t.rich("quotes.title", richTags)}
            />
            <QuotesPanel />
          </div>
        </section>

        <section className="v2-section v2-event">
          <div className="v2-wrap">
            <Link href={govware2026.detailsPath} className="v2-event__card">
              <div className="v2-event__copy">
                <p className="v2-event__pills">
                  <span>{t("event.recap")}</span>
                  <span>{t("event.booth", { booth: govware2026.booth })}</span>
                </p>
                <h2>{t.rich("event.title", richTags)}</h2>
                <p className="v2-event__talk">{t("event.lead", { booth: govware2026.booth })}</p>
                <ul className="v2-event__meta">
                  <li>
                    <CalendarDays size={16} strokeWidth={1.75} />
                    {govware2026.dates}
                  </li>
                  <li>
                    <MapPin size={16} strokeWidth={1.75} />
                    {govware2026.shortVenue}
                  </li>
                </ul>
                <div className="v2-event__actions">
                  <span className="v2-btn v2-btn-light">
                    {t("event.readRecap")}
                    <ArrowRight size={16} strokeWidth={2} />
                  </span>
                </div>
              </div>
              <img
                src={govwareRecap.conversations.feature.src}
                alt=""
                loading="lazy"
              />
            </Link>
          </div>
        </section>

        <section className="v2-section v2-section--white">
          <div className="v2-wrap v2-metrics">
            <div className="v2-metrics__copy">
              <p className="v2-eyebrow">
                {t("metrics.eyebrow")}
              </p>
              <h2>{t.rich("metrics.title", richTags)}</h2>
              <p>{t("metrics.copy")}</p>
            </div>
            <div className="v2-metrics__grid">
              {(["sast", "sca", "iac", "apk", "image"] as const).map((key) => (
                <article key={key}>
                  <h3>{t(`metrics.items.${key}.title`)}</h3>
                  <p>{t(`metrics.items.${key}.copy`)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="v2-section">
          <div className="v2-wrap">
            <SectionHead
              eyebrow={t("blog.eyebrow")}
              title={t.rich("blog.title", richTags)}
              lead={t("blog.lead")}
            />
            <div className="v2-blog">
              {posts.map((post) => (
                <a
                  key={post.id}
                  className="v2-blog__post"
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="v2-blog__art">
                    {post.imageUrl ? (
                      <Image
                        src={post.imageUrl}
                        alt=""
                        fill
                        sizes="(max-width: 720px) 100vw, 427px"
                      />
                    ) : (
                      <span className="v2-blog__art-fallback">Medium</span>
                    )}
                  </div>
                  <div className="v2-blog__body">
                    <p className="v2-blog__meta">
                      <span>{post.categories[0] ?? "Medium"}</span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt, locale)}</time>
                    </p>
                    <h3>{post.title}</h3>
                    <span className="v2-blog__more">
                      {t("blog.readMore")}
                      <ArrowUpRight size={15} strokeWidth={2} />
                    </span>
                  </div>
                </a>
              ))}
              <Link href="/blog" className="v2-blog__all">
                <span>Medium · @axilerblog</span>
                <h3>{t("blog.allTitle")}</h3>
                <p>{t("blog.allCopy")}</p>
                <span className="v2-blog__go" aria-hidden="true">
                  <ArrowUpRight size={22} strokeWidth={2} />
                </span>
              </Link>
            </div>
          </div>
        </section>

        <section className="v2-section v2-section--white">
          <div className="v2-wrap v2-faq">
            <div>
              <p className="v2-eyebrow">
                {t("faq.eyebrow")}
              </p>
              <h2>{t.rich("faq.title", richTags)}</h2>
              <p>
                {t.rich("faq.copy", {
                  mail: (chunks) => <a href="mailto:sales@axiler.com">{chunks}</a>,
                })}
              </p>
            </div>
            <FaqList />
          </div>
        </section>

        <section className="v2-section v2-cta">
          <div className="v2-wrap">
            <article>
              <div className="v2-cta__orbit v2-cta__orbit--lg" aria-hidden="true" />
              <div className="v2-cta__orbit v2-cta__orbit--sm" aria-hidden="true" />
              <div className="v2-cta__glow" aria-hidden="true" />
              <div className="v2-cta__body">
                <p className="v2-eyebrow is-light">{t("cta.eyebrow")}</p>
                <h2>{t.rich("cta.title", richTags)}</h2>
                <p>{t("cta.copy")}</p>
                <div className="v2-actions">
                  <Link href={demoPath} className="v2-btn v2-btn-light">
                    {t("cta.bookDemo")}
                    <ArrowUpRight size={16} strokeWidth={2} />
                  </Link>
                  <Link href="/solutions" className="v2-btn v2-btn-ghost">
                    {t("cta.explore")}
                    <ArrowRight size={16} strokeWidth={2} />
                  </Link>
                </div>
              </div>
              <ul className="v2-cta__proof">
                {(["demo", "review", "soc2"] as const).map((key) => (
                  <li key={key}>
                    <strong>{t(`cta.proof.${key}.title`)}</strong>
                    <span>{t(`cta.proof.${key}.copy`)}</span>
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

function NoiseField() {
  const cols = 16;
  const rows = 7;
  const hot = new Set(["10-0", "12-1", "13-1", "14-2", "11-3", "13-4", "14-5", "9-5", "4-2"]);
  return (
    <div className="v2-pain__noise" aria-hidden="true">
      {Array.from({ length: rows * cols }, (_, i) => {
        const key = `${i % cols}-${Math.floor(i / cols)}`;
        return <b key={i} className={hot.has(key) ? "is-hot" : undefined} />;
      })}
    </div>
  );
}

function ToolScatter() {
  const nodes = [
    { id: "sast", label: "SAST", x: 62, y: 22, mark: false },
    { id: "waf", label: "WAF", x: 148, y: 16, mark: false },
    { id: "api", label: "API", x: 214, y: 22, mark: false },
    { id: "sca", label: "SCA", x: 62, y: 64, mark: false },
    { id: "runtime", label: "Runtime", x: 148, y: 68, mark: false },
    { id: "dast", label: "DAST", x: 62, y: 106, mark: false },
    { id: "cloud", label: "Cloud", x: 214, y: 96, mark: true },
  ];
  const edges = [
    ["sast", "sca"],
    ["sca", "dast"],
    ["sca", "runtime"],
    ["sast", "waf"],
    ["waf", "api"],
    ["waf", "runtime"],
    ["runtime", "cloud"],
  ] as const;
  const at = Object.fromEntries(nodes.map((node) => [node.id, node]));
  return (
    <div className="v2-pain__graph" aria-hidden="true">
      <svg viewBox="0 0 280 132" preserveAspectRatio="none">
        {edges.map(([from, to]) => (
          <line
            key={`${from}-${to}`}
            x1={at[from].x}
            y1={at[from].y}
            x2={at[to].x}
            y2={at[to].y}
          />
        ))}
      </svg>
      {nodes.map((node) => (
        <span
          key={node.id}
          className={node.mark ? "is-mark" : undefined}
          style={{ left: `${(node.x / 280) * 100}%`, top: `${(node.y / 132) * 100}%` }}
        >
          {node.label}
          {node.mark ? <i /> : null}
        </span>
      ))}
    </div>
  );
}

function TriagePipeline({ t }: { t: HomeT }) {
  return (
    <div className="v2-pain__pipe" aria-hidden="true">
      {(["scan", "sort", "check", "route", "fix"] as const).map((step) => (
        <div key={step}>
          <span>{t(`problem.pipeline.${step}`)}</span>
          <b />
        </div>
      ))}
    </div>
  );
}

function SectionHead({
  eyebrow,
  title,
  lead,
  center,
  light,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`v2-head${center ? " is-center" : ""}${light ? " is-light" : ""}`}>
      <div>
        <p className="v2-eyebrow">
          {eyebrow}
        </p>
        <h2>{title}</h2>
      </div>
      {lead ? <p>{lead}</p> : null}
    </div>
  );
}

const heroModules = [
  { lines: ["Agentic", "Code Analysis"], icon: Code2 },
  { lines: ["Agentic", "DAST"], icon: Radar },
  { lines: ["API", "Security"], icon: Link2 },
  { lines: ["Agentic", "WAF"], icon: Shield },
  { lines: ["Cloud", "Security"], icon: Cloud },
] as const;

const fixRows = [
  { n: "01", key: "sqli", path: "POST /api/orders", tags: ["SAST", "DAST", "WAF"], level: "critical", focus: true, solve: "a" },
  { n: "02", key: "bucket", path: "s3://billing-exports", tags: ["Cloud", "WAF"], level: "critical", focus: false, solve: "b" },
  { n: "03", key: "bola", path: "GET /v2/users/{id}", tags: ["API", "DAST"], level: "high", focus: false, solve: "c" },
] as const;

const signalChips = ["reachable", "exploit", "traffic", "owner"] as const;

const noiseCounts = [
  ["duplicates", 512],
  ["unreachable", 198],
  ["theoretical", 125],
] as const;

const threatPackets = [
  { label: "SQLi", path: "M72 102 C 96 148, 190 150, 268 158", tone: "crit", delay: "0s" },
  { label: "XSS", path: "M186 102 C 210 142, 248 148, 286 156", tone: "high", delay: "0.12s" },
  { label: "BOLA", path: "M300 102 L 300 150", tone: "crit", delay: "0.2s" },
  { label: "Secret", path: "M414 102 C 390 142, 352 148, 314 156", tone: "high", delay: "0.08s" },
  { label: "IAM", path: "M528 102 C 504 148, 410 150, 332 158", tone: "warn", delay: "0.16s" },
  { label: "CVE", path: "M132 222 C 170 218, 200 224, 248 232", tone: "crit", delay: "0.24s" },
] as const;

const heroWires = {
  pull: [
    "M72 102 C 96 148, 190 150, 268 158",
    "M186 102 C 210 142, 248 148, 286 156",
    "M300 102 L 300 150",
    "M414 102 C 390 142, 352 148, 314 156",
    "M528 102 C 504 148, 410 150, 332 158",
    "M132 222 C 170 218, 200 224, 248 232",
  ],
  noise: ["M352 232 C 390 224, 420 218, 468 222"],
  cases: ["M300 348 L 300 364"],
  approve: ["M300 396 L 300 416"],
  fix: ["M300 508 L 300 528"],
} as const;

function WireGroup({
  paths,
  group,
}: {
  paths: readonly string[];
  group: "pull" | "noise" | "cases" | "approve" | "fix";
}) {
  return (
    <g className={`v2-wires__${group}`}>
      {paths.map((d) => (
        <path key={`base-${d}`} className="v2-wires__base" d={d} />
      ))}
      {paths.map((d) => (
        <path key={`flow-${d}`} className="v2-wires__flow" d={d} />
      ))}
    </g>
  );
}

function HeroVisual({ t }: { t: HomeT }) {
  return (
    <HeroVisualFrame>
      <div className="v2-visual__canvas">
        <svg className="v2-wires" viewBox="0 0 600 840">
          <WireGroup group="pull" paths={heroWires.pull} />
          <WireGroup group="noise" paths={heroWires.noise} />
          <WireGroup group="cases" paths={heroWires.cases} />
          <WireGroup group="approve" paths={heroWires.approve} />
          <WireGroup group="fix" paths={heroWires.fix} />
        </svg>

        <div className="v2-threats" aria-hidden="true">
          {threatPackets.map((threat) => (
            <span
              key={threat.label}
              className={`v2-threat is-${threat.tone}`}
              style={{ offsetPath: `path("${threat.path}")`, animationDelay: threat.delay }}
            >
              {threat.tone === "crit" ? <Bug size={8} /> : <ShieldAlert size={8} />}
              {threat.label}
            </span>
          ))}
        </div>

        <div className="v2-visual__labels">
          <span>{t("visual.modulesLabel")}</span>
          <span className="v2-visual__status">
            <b className="is-pull">{t("visual.status.pull")}</b>
            <b className="is-process">{t("visual.status.process")}</b>
            <b className="is-noise">{t("visual.status.noise")}</b>
            <b className="is-approve">{t("visual.status.approve")}</b>
            <b className="is-cases">{t("visual.status.cases")}</b>
            <b className="is-solved">{t("visual.status.solved")}</b>
          </span>
        </div>

        <div className="v2-mods">
          {heroModules.map((module) => (
            <div key={module.lines.join("-")} className="v2-mod">
              <i>
                <module.icon size={16} />
              </i>
              <span>
                {module.lines[0]}
                <br />
                {module.lines[1]}
              </span>
            </div>
          ))}
        </div>

        <div className="v2-third">
          <i>
            <Link2 size={14} />
          </i>
          <strong>{t("visual.thirdParty")}</strong>
          <small>{t("visual.thirdPartySub")}</small>
          <div>
            <span>Snyk</span>
            <span>Semgrep</span>
            <span>Sonar</span>
            <span>GitHub</span>
          </div>
        </div>

        <div className="v2-cube">
          <svg viewBox="0 0 300 224">
            <defs>
              <linearGradient id="v2Plate" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#1a2b66" />
                <stop offset="0.5" stopColor="#2c5491" />
                <stop offset="1" stopColor="#1a2b66" />
              </linearGradient>
              <linearGradient id="v2CubeTop" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#4b88bf" />
                <stop offset="1" stopColor="#2d5a96" />
              </linearGradient>
              <linearGradient id="v2CubeLeft" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#2f5c98" />
                <stop offset="1" stopColor="#1b3270" />
              </linearGradient>
              <linearGradient id="v2CubeRight" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#24447f" />
                <stop offset="1" stopColor="#13235a" />
              </linearGradient>
              <radialGradient id="v2CoreGlow" cx="50%" cy="45%" r="50%">
                <stop offset="0" stopColor="#7dc8e8" stopOpacity="0.55" />
                <stop offset="1" stopColor="#7dc8e8" stopOpacity="0" />
              </radialGradient>
            </defs>
            <ellipse cx="150" cy="72" rx="58" ry="58" fill="url(#v2CoreGlow)" />
            <polygon points="150,96 236,140 150,184 64,140" fill="url(#v2Plate)" stroke="#bfe8fa" strokeOpacity="0.4" />
            <polygon points="150,108 214,140 150,172 86,140" fill="none" stroke="#bfe8fa" strokeOpacity="0.35" />
            <polygon points="150,10 228,49 150,88 72,49" fill="url(#v2CubeTop)" stroke="#e2f5ff" strokeOpacity="0.75" />
            <polygon points="72,49 150,88 150,172 72,133" fill="url(#v2CubeLeft)" stroke="#bfe8fa" strokeOpacity="0.55" />
            <polygon points="150,88 228,49 228,133 150,172" fill="url(#v2CubeRight)" stroke="#bfe8fa" strokeOpacity="0.45" />
          </svg>
          <span>
            <Settings size={22} strokeWidth={1.85} aria-hidden="true" />
          </span>
          <em className="v2-cube__dots">
            <i />
            <i />
            <i />
          </em>
        </div>

        <ul className="v2-noise">
          <li>{t("visual.noise.title")}</li>
          {noiseCounts.map(([key, count]) => (
            <li key={key}>
              {t.rich(`visual.noise.${key}`, { count, b: (chunks) => <b>{chunks}</b> })}
            </li>
          ))}
        </ul>

        <div className="v2-engine">
          <small>
            <span className="is-idle">{t("visual.engineIdle")}</span>
            <span className="is-work">{t("visual.engineWork")}</span>
          </small>
          <strong>Axiler Resolve</strong>
        </div>

        <ul className="v2-signals">
          {signalChips.map((chip) => (
            <li key={chip}>
              <Check size={12} />
              {t(`visual.signals.${chip}`)}
            </li>
          ))}
        </ul>

        <div className="v2-approve">
          <span className="v2-approve__icon" aria-hidden="true">
            <UserCheck size={16} strokeWidth={1.85} />
          </span>
          <div>
            <strong>{t("visual.approveTitle")}</strong>
            <small>{t("visual.approveSub")}</small>
          </div>
          <span className="v2-approve__status">
            <em className="is-wait">{t("visual.approveWait")}</em>
            <em className="is-ok">
              <Check size={12} />
              {t("visual.approveOk")}
            </em>
          </span>
        </div>

        <article className="v2-fix">
          <header>
            <div>
              <small>{t("visual.fixNote")}</small>
              <strong>{t("visual.fixTitle")}</strong>
            </div>
            <p className="v2-fix__count">
              <s>847</s>
              <ArrowRight size={14} />
              <b className="is-open">12</b>
              <b className="is-mid">10</b>
              <b className="is-low">9</b>
              <b className="is-done">{t("visual.fixResolved")}</b>
            </p>
          </header>
          {fixRows.map((row) => (
            <div
              key={row.n}
              className={[
                "v2-fix__row",
                `is-solve-${row.solve}`,
                row.focus ? "is-focus" : "",
                row.level === "critical" ? "is-critical" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <span className="v2-fix__n">{row.n}</span>
              <span className="v2-fix__check" aria-hidden="true">
                <CircleCheck size={14} />
              </span>
              <div>
                <b>{t(`visual.fixRows.${row.key}`)}</b>
                <small>{row.path}</small>
              </div>
              <div>
                {row.tags.map((tag) => (
                  <em key={tag}>{tag}</em>
                ))}
                <i className={`is-sev${row.level === "high" ? " is-high" : ""}`}>{t(`severity.${row.level}`)}</i>
                <i className="is-solving">{t("visual.fixSolving")}</i>
                <i className="is-fixed">{t("visual.fixFixed")}</i>
              </div>
            </div>
          ))}
        </article>
      </div>
    </HeroVisualFrame>
  );
}
