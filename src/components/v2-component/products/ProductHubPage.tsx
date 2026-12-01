import type { ReactNode } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CircleCheck,
  GitMerge,
  ListChecks,
  Plug,
  Radar,
  RefreshCw,
  Share2,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { LucideIcon as Icon } from "@/components/LucideIcon";
import { V2Footer } from "@/components/v2-component/chrome/V2Footer";
import { V2Header } from "@/components/v2-component/chrome/V2Header";
import { getResolveCapabilities, getWorkflowSteps } from "@/content/solutions-data";
import { Link } from "@/i18n/navigation";
import { HubStage } from "./HubStage";
import { HubSurfaces } from "./HubSurfaces";
import { routing, type Locale } from "@/i18n/routing";
import { athenaProductPath, demoPath, resolveProductPath } from "@/lib/site";
import "../home/home.css";
import "./product-page.css";
import "./product-hub.css";

type Step = {
  num: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

type StoryBeat = {
  num: string;
  title: string;
  description: string;
};

type HubCopy = {
  kicker: string;
  name: string;
  title: string;
  titleEm: string;
  description: string;
  secondaryHref: string;
  secondaryLabel: string;
  pills: { icon: string; label: string }[];
  stats: { value: string; label: string }[];
  aboutEyebrow: string;
  aboutTitle: string;
  aboutLead: string;
  points: { icon: string; title: string; description: string }[];
  storyEyebrow: string;
  storyTitle: string;
  storyLead: string;
  story: StoryBeat[];
  howEyebrow: string;
  howTitle: string;
  howLead: string;
  howId: string;
  steps: Step[];
  overviewEyebrow: string;
  overviewTitle: string;
  overviewLead: string;
  overviewId: string;
  siblingEyebrow: string;
  siblingTitle: string;
  siblingCopy: string;
  siblingHref: string;
  siblingCta: string;
  ctaTitle: string;
  ctaAccent: string;
  ctaCopy: string;
};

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

const resolveAnchors = [
  "scanner-ingestion",
  "correlation",
  "asset-weight",
  "prioritization",
  "human-approval",
] as const;

const athenaSteps: Step[] = [
  {
    num: "01",
    title: "Watch each surface",
    description:
      "Turn on the modules you need. Code, running apps, live traffic, APIs, and cloud posture each have an agent.",
    icon: Radar,
  },
  {
    num: "02",
    title: "Share what they see",
    description:
      "A blocked request, a reachable code path, a shadow API, or a public bucket becomes context the other modules can use.",
    icon: Share2,
  },
  {
    num: "03",
    title: "Hand off one picture",
    description:
      "Athena sends that shared context to Axiler Resolve, alongside findings from the scanners you already run.",
    icon: GitMerge,
  },
  {
    num: "04",
    title: "Approve, then retest",
    description:
      "Your team approves the fix once. The agents can retest until that risk is gone.",
    icon: UserCheck,
  },
];

const athenaStory: StoryBeat[] = [
  {
    num: "01",
    title: "WAAP",
    description: "WAF blocks SQLi on /api/orders. API Security adds shadow and BOLA context.",
  },
  {
    num: "02",
    title: "Code",
    description: "SAST marks the query reachable. Secrets, IaC, SCA, Mobile, and Containers join.",
  },
  {
    num: "03",
    title: "DAST + Cloud",
    description: "Hosts and Issues confirm it live. Cloud suggests the weight for Resolve.",
  },
  {
    num: "04",
    title: "Hand off",
    description: "One shared finding leaves Athena for Resolve to rank.",
  },
];

const resolveStory: StoryBeat[] = [
  {
    num: "01",
    title: "Ingest",
    description: "Athena agents and 30+ scanners feed the same intake.",
  },
  {
    num: "02",
    title: "Correlate",
    description: "Duplicate reports of /api/orders collapse into one finding.",
  },
  {
    num: "03",
    title: "Weight",
    description: "Cloud suggests critical. Your team confirms or overrides.",
  },
  {
    num: "04",
    title: "Rank & approve",
    description: "The queue orders the work. A person ships the fix.",
  },
];

function athenaCopy(): HubCopy {
  return {
    kicker: "AppSec Suite",
    name: "Athena",
    title: "Four surfaces.",
    titleEm: "One shared context.",
    description:
      "Athena is the agent layer of Axiler — the same surfaces you see in the product: WAAP (WAF + API Security), Agentic Code Analysis, DAST, and Cloud Security. Each surface shares context so one finding leaves Athena already tied together for Resolve.",
    secondaryHref: "#how",
    secondaryLabel: "How Athena works",
    pills: [
      { icon: "shield", label: "WAAP" },
      { icon: "code-2", label: "Code analysis" },
      { icon: "radar", label: "DAST" },
      { icon: "cloud", label: "Cloud security" },
    ],
    stats: [],
    aboutEyebrow: "What it is",
    aboutTitle: "Athena is where the agents live",
    aboutLead:
      "The product sidebar is the product: WAAP, Agentic Code Analysis, DAST, and Cloud Security. Together they hold one context for a finding, instead of separate alert lists.",
    points: [
      {
        icon: "shield",
        title: "WAAP at the edge",
        description:
          "WAF and API Security sit together. A blocked SQLi probe and a shadow route become shared context for code and DAST.",
      },
      {
        icon: "code-2",
        title: "Code analysis goes deep",
        description:
          "Scan what you ship — source, secrets, packages, infrastructure, mobile, and images — and share reachability with the other agents.",
      },
      {
        icon: "radar",
        title: "DAST and cloud prove exposure",
        description:
          "Prove risk on running apps, then use cloud posture to suggest the asset weight your team confirms in Resolve.",
      },
    ],
    storyEyebrow: "One finding",
    storyTitle: "SQLi on /api/orders, across every Athena surface",
    storyLead:
      "The same issue moves through WAAP, code analysis, DAST, and cloud — without anyone copying alerts between tools.",
    story: athenaStory,
    howEyebrow: "How it works",
    howTitle: "From a signal to a shared finding",
    howLead:
      "Watch each Athena surface pick up the same injection and pass what it learns — the modules match what you open in the product.",
    howId: "how",
    steps: athenaSteps,
    overviewEyebrow: "What Athena covers",
    overviewTitle: "Four surfaces. One shared finding.",
    overviewLead:
      "Each surface does one job on the same issue — stop it, locate it, prove it, weigh it — then hands that context to Resolve.",
    overviewId: "modules",
    siblingEyebrow: "Next",
    siblingTitle: "Findings leave Athena in Axiler Resolve",
    siblingCopy:
      "Resolve merges Athena’s output with the scanners you already own, checks asset weight with your team, and ranks one queue.",
    siblingHref: resolveProductPath,
    siblingCta: "Open Axiler Resolve",
    ctaTitle: "See Athena",
    ctaAccent: "on your stack.",
    ctaCopy:
      "We’ll walk the modules you need, show how they share context, and where that picture lands in Resolve.",
  };
}

function resolveCopy(steps: Step[]): HubCopy {
  return {
    kicker: "Triage & prioritization",
    name: "Axiler Resolve",
    title: "Every finding.",
    titleEm: "One ranked queue.",
    description:
      "Axiler Resolve is the triage layer under Athena. It takes findings from the Athena agents and from scanners you already run, merges duplicates, checks how important each asset is with your team, and ranks what to fix first.",
    secondaryHref: "#platform",
    secondaryLabel: "How Resolve works",
    pills: [
      { icon: "plug", label: "Ingest" },
      { icon: "git-merge", label: "Correlate" },
      { icon: "scale", label: "Verify weight" },
      { icon: "list-checks", label: "Rank" },
      { icon: "user-check", label: "Approve" },
    ],
    stats: [],
    aboutEyebrow: "What it is",
    aboutTitle: "Resolve decides the order of work",
    aboutLead:
      "Detection stays in Athena and in the tools you already own. Resolve is where those findings become one queue, ordered by what matters to the business.",
    points: [
      {
        icon: "layers",
        title: "The layer under the agents",
        description:
          "Athena and your existing scanners detect. Resolve does not replace them. It decides which finding your team should fix first.",
      },
      {
        icon: "git-merge",
        title: "One finding, even when five tools report it",
        description:
          "SAST, DAST, WAF, cloud, and a third-party scanner can describe the same issue. Resolve merges them and keeps each tool’s context.",
      },
      {
        icon: "user-check",
        title: "Your team sets the weight",
        description:
          "Resolve suggests how important an asset is from exposure. Someone confirms that, or sets their own, before the queue is ranked.",
      },
    ],
    storyEyebrow: "One queue",
    storyTitle: "From Athena modules to work you can ship",
    storyLead:
      "WAAP, Code Analysis, DAST, Cloud, plus Snyk or Semgrep, all land here. Resolve correlates them, you confirm the weight, then a person approves the fix.",
    story: resolveStory,
    howEyebrow: "How it works",
    howTitle: "From raw findings to a queue you trust",
    howLead:
      "Connect Athena modules and the scanners you already run. Resolve correlates, you confirm the weight, then the ranked work starts.",
    howId: "platform",
    steps,
    overviewEyebrow: "Total overview",
    overviewTitle: "Everything Resolve does",
    overviewLead:
      "Five jobs, from the moment a finding arrives to the moment someone approves the fix — fed by the Athena modules below.",
    overviewId: "resolve",
    siblingEyebrow: "Where findings start",
    siblingTitle: "The agents live in Athena",
    siblingCopy:
      "WAAP, Agentic Code Analysis, DAST, and Cloud Security share context with each other before a finding reaches this queue.",
    siblingHref: athenaProductPath,
    siblingCta: "Open Athena",
    ctaTitle: "See Resolve",
    ctaAccent: "on your queue.",
    ctaCopy:
      "Bring a sample of findings from Athena or from the scanners you already use. We’ll show the ranked queue and the approval step.",
  };
}

function AthenaBoard() {
  const surfaces = [
    { id: "waap", label: "WAAP", detail: "Probe blocked", icon: "shield", share: 28, tone: "#7dc8e8" },
    { id: "code", label: "Code", detail: "Path reachable", icon: "code-2", share: 32, tone: "#60a5fa" },
    { id: "dast", label: "DAST", detail: "Exploit proven", icon: "radar", share: 22, tone: "#34d399" },
    { id: "cloud", label: "Cloud", detail: "Weight suggested", icon: "cloud", share: 18, tone: "#fbbf24" },
  ] as const;

  return (
    <figure className="v2-hub-board v2-hub-viz" aria-label="Athena shared context graph">
      <div className="v2-hub-board__bar">
        <span className="v2-hub-board__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>Illustrative · shared finding</span>
        <b>Agents syncing</b>
      </div>

      <div className="v2-hub-viz__canvas">
        <svg className="v2-hub-viz__mesh" viewBox="0 0 520 320" aria-hidden="true">
          <defs>
            <linearGradient id="hubMesh" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#bfe8fa" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#7dc8e8" stopOpacity="0.45" />
            </linearGradient>
            <filter id="hubGlow">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path d="M96 56 C 170 56, 220 140, 260 160" stroke="url(#hubMesh)" />
          <path d="M424 56 C 350 56, 300 140, 260 160" stroke="url(#hubMesh)" />
          <path d="M96 264 C 170 264, 220 190, 260 168" stroke="url(#hubMesh)" />
          <path d="M424 264 C 350 264, 300 190, 260 168" stroke="url(#hubMesh)" />
          <circle cx="260" cy="164" r="42" fill="rgba(125,200,232,0.08)" stroke="rgba(125,200,232,0.28)" />
          <circle cx="260" cy="164" r="6" fill="#7dc8e8" filter="url(#hubGlow)" />
        </svg>

        <div className="v2-hub-viz__grid">
          {surfaces.map((surface) => (
            <div key={surface.id} className={`v2-hub-viz__node is-${surface.id}`}>
              <span className="v2-hub-viz__ic" style={{ color: surface.tone }}>
                <Icon name={surface.icon} size={15} />
              </span>
              <div>
                <strong>{surface.label}</strong>
                <small>{surface.detail}</small>
              </div>
            </div>
          ))}

          <article className="v2-hub-viz__card">
            <header>
              <span>SQLi</span>
              <em>Critical</em>
            </header>
            <strong>POST /api/orders</strong>
            <p>One finding. Four surfaces already attached.</p>
            <div className="v2-hub-viz__tags">
              <span>WAF</span>
              <span>SAST</span>
              <span>DAST</span>
              <span>Cloud</span>
            </div>
          </article>
        </div>
      </div>

      <div className="v2-hub-viz__footer">
        <div className="v2-hub-viz__meter" aria-hidden="true">
          {surfaces.map((surface) => (
            <i key={surface.id} style={{ flex: surface.share, background: surface.tone }} />
          ))}
        </div>
        <ul>
          {surfaces.map((surface) => (
            <li key={surface.id}>
              <i style={{ background: surface.tone }} />
              {surface.label}
              <em>{surface.share}%</em>
            </li>
          ))}
        </ul>
        <p>
          <GitMerge size={14} strokeWidth={1.75} aria-hidden="true" />
          Handed to Axiler Resolve as one picture
        </p>
      </div>
    </figure>
  );
}

function ResolveBoard() {
  const sources = [
    { label: "Athena", value: 38, tone: "#7dc8e8" },
    { label: "Snyk", value: 24, tone: "#60a5fa" },
    { label: "Semgrep", value: 18, tone: "#34d399" },
    { label: "Sonar", value: 12, tone: "#a78bfa" },
    { label: "Cloud", value: 8, tone: "#fbbf24" },
  ];
  const queue = [
    { title: "SQLi · /api/orders", path: "SAST · DAST · WAF", sev: "Critical", score: 9.8 },
    { title: "Public storage bucket", path: "Cloud · WAF", sev: "Critical", score: 9.1 },
    { title: "BOLA · /v2/users/{id}", path: "API · DAST", sev: "High", score: 7.4 },
  ];

  return (
    <figure className="v2-hub-board v2-hub-viz is-resolve" aria-label="Axiler Resolve correlation graph">
      <div className="v2-hub-board__bar">
        <span className="v2-hub-board__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>Illustrative · unified findings</span>
        <b>Correlating</b>
      </div>

      <div className="v2-hub-viz__split">
        <div className="v2-hub-viz__panel">
          <div className="v2-hub-viz__stat">
            <span>Noise removed</span>
            <strong>
              847
              <ArrowRight size={16} aria-hidden="true" />
              <b>12</b>
            </strong>
            <small>Duplicates, unreachable, and theory dropped</small>
          </div>

          <svg className="v2-hub-viz__spark" viewBox="0 0 220 72" aria-hidden="true">
            <defs>
              <linearGradient id="hubSpark" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7dc8e8" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#7dc8e8" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 58 L18 52 L36 56 L54 40 L72 46 L90 28 L108 34 L126 18 L144 26 L162 14 L180 22 L198 10 L220 16 L220 72 L0 72 Z" fill="url(#hubSpark)" />
            <path d="M0 58 L18 52 L36 56 L54 40 L72 46 L90 28 L108 34 L126 18 L144 26 L162 14 L180 22 L198 10 L220 16" fill="none" stroke="#7dc8e8" strokeWidth="2.2" strokeLinecap="round" />
          </svg>

          <ul className="v2-hub-viz__sources">
            {sources.map((source) => (
              <li key={source.label}>
                <span>{source.label}</span>
                <i>
                  <b style={{ width: `${source.value}%`, background: source.tone }} />
                </i>
                <em>{source.value}%</em>
              </li>
            ))}
          </ul>
        </div>

        <div className="v2-hub-viz__panel is-queue">
          <header>
            <div>
              <span>Ranked queue</span>
              <strong>What to fix first</strong>
            </div>
            <em>Approve</em>
          </header>
          <ol>
            {queue.map((item, index) => (
              <li key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <strong>{item.title}</strong>
                  <small>{item.path}</small>
                </div>
                <aside>
                  <b className={item.sev === "High" ? "is-high" : undefined}>{item.sev}</b>
                  <em>{item.score.toFixed(1)}</em>
                </aside>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <p>
        <UserCheck size={14} strokeWidth={1.75} aria-hidden="true" />
        Human approval before a fix ships
      </p>
    </figure>
  );
}

function AboutSection({ copy }: { copy: HubCopy }) {
  return (
    <section className="v2-section">
      <div className="v2-wrap">
        <div className="v2-pd-head">
          <p className="v2-eyebrow">{copy.aboutEyebrow}</p>
          <h2>{copy.aboutTitle}</h2>
          <p className="v2-pd-lead">{copy.aboutLead}</p>
        </div>
        <ul className="v2-hub-points">
          {copy.points.map((point) => (
            <li key={point.title}>
              <span className="v2-hub-tile" aria-hidden="true">
                <Icon name={point.icon} size={18} />
              </span>
              <h3>{point.title}</h3>
              <p>{point.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function StorySection({ copy }: { copy: HubCopy }) {
  return (
    <section className="v2-section v2-section--soft">
      <div className="v2-wrap">
        <div className="v2-pd-head">
          <p className="v2-eyebrow">{copy.storyEyebrow}</p>
          <h2>{copy.storyTitle}</h2>
          <p className="v2-pd-lead">{copy.storyLead}</p>
        </div>
        <ol className="v2-hub-story">
          {copy.story.map((beat) => (
            <li key={beat.num}>
              <span>{beat.num}</span>
              <h3>{beat.title}</h3>
              <p>{beat.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ResolveOverview({ locale }: { locale: Locale }) {
  const capabilities = getResolveCapabilities(locale);
  return (
    <>
      <ul className="v2-hub-mods">
        {capabilities.map((capability, index) => (
          <li key={capability.title} id={`overview-${resolveAnchors[index]}`}>
            <article>
              <span className="v2-hub-tile" aria-hidden="true">
                <Icon name={capability.icon} size={18} />
              </span>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
            </article>
          </li>
        ))}
      </ul>
      <div className="v2-hub-tools">
        <div className="v2-hub-tools__label">
          <strong>Also ingests</strong>
          <span>Scanners you already run</span>
        </div>
        <div
          className="v2-hub-tools__track"
          aria-label={scanners.map((scanner) => scanner.name).join(", ")}
        >
          <ul>
            {[...scanners, ...scanners].map((scanner, index) => (
              <li
                key={`${scanner.name}-${index}`}
                aria-hidden={index >= scanners.length ? true : undefined}
              >
                <Image src={scanner.logo} alt="" width={18} height={18} />
                {scanner.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

function StepsSection({ copy }: { copy: HubCopy }) {
  return (
    <section className="v2-section">
      <div className="v2-wrap">
        <div className="v2-pd-head">
          <p className="v2-eyebrow">In practice</p>
          <h2>How the work moves</h2>
          <p className="v2-pd-lead">
            A short path from detection to a fix your team is willing to ship.
          </p>
        </div>
        <ol className="v2-hub-steps">
          {copy.steps.map((step) => {
            const StepIcon = step.icon;
            return (
              <li key={step.num}>
                <span className="v2-hub-tile" aria-hidden="true">
                  <StepIcon size={18} strokeWidth={1.75} />
                </span>
                <em>{step.num}</em>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function HubFrame({
  copy,
  locale,
  board,
  variant,
  bookDemo,
  letsTalk,
  proof,
}: {
  copy: HubCopy;
  locale: Locale;
  board: ReactNode;
  variant: "athena" | "resolve";
  bookDemo: string;
  letsTalk: string;
  proof: { title: string; copy: string }[];
}) {
  return (
    <div className="v2" lang={locale}>
      <V2Header />
      <main className="v2-hub">
        <section className="v2-pd-hero">
          <div className="v2-hero__grid" aria-hidden="true" />
          <div className="v2-hero__glow v2-hero__glow-a" aria-hidden="true" />
          <div className="v2-hero__glow v2-hero__glow-b" aria-hidden="true" />
          <div className="v2-wrap v2-pd-hero__inner">
            <div className="v2-pd-hero__copy">
              <p className="v2-kicker">
                <span>{copy.kicker}</span>
                {copy.name}
              </p>
              <h1>
                {copy.title}
                <em>{copy.titleEm}</em>
              </h1>
              <p className="v2-pd-hero__sub">{copy.description}</p>
              <div className="v2-actions">
                <Link href={demoPath} className="v2-btn v2-btn-light">
                  {bookDemo}
                  <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                </Link>
                <Link href={copy.secondaryHref} className="v2-btn v2-btn-ghost">
                  {copy.secondaryLabel}
                  <ArrowDown size={16} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
              <ul className="v2-pd-pills">
                {copy.pills.map((pill) => (
                  <li key={pill.label}>
                    <Icon name={pill.icon} size={14} />
                    {pill.label}
                  </li>
                ))}
              </ul>
            </div>
            <div className="v2-pd-hero__visual">{board}</div>
          </div>
        </section>

        <section className="v2-section v2-hub-how" id={copy.howId}>
          <div className="v2-wrap">
            <div className="v2-hub-how__head">
              <p className="v2-eyebrow">{copy.howEyebrow}</p>
              <h2>{copy.howTitle}</h2>
              <p>{copy.howLead}</p>
            </div>
            <HubStage variant={variant} />
          </div>
        </section>

        <AboutSection copy={copy} />
        <StorySection copy={copy} />
        <StepsSection copy={copy} />

        <section className="v2-section v2-section--white" id={copy.overviewId}>
          <div className="v2-wrap">
            <div className="v2-pd-head">
              <p className="v2-eyebrow">{copy.overviewEyebrow}</p>
              <h2>{copy.overviewTitle}</h2>
              <p className="v2-pd-lead">{copy.overviewLead}</p>
            </div>
            {variant === "athena" ? (
              <HubSurfaces />
            ) : (
              <ResolveOverview locale={locale} />
            )}
            {variant === "resolve" ? (
              <div className="v2-hub-feed">
                <div className="v2-pd-head is-left">
                  <p className="v2-eyebrow">Athena feed</p>
                  <h3>How Athena findings enter this queue</h3>
                  <p className="v2-pd-lead">
                    Each Athena surface contributes a different proof on the same issue. Resolve merges that with scanners you already run.
                  </p>
                </div>
                <HubSurfaces tone="resolve" />
              </div>
            ) : null}
            <article className="v2-hub-next">
              <div>
                <p className="v2-eyebrow is-light">{copy.siblingEyebrow}</p>
                <h2>{copy.siblingTitle}</h2>
                <p>{copy.siblingCopy}</p>
              </div>
              <Link href={copy.siblingHref} className="v2-btn v2-btn-light">
                {copy.siblingCta}
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </article>
          </div>
        </section>

        <section className="v2-section v2-cta">
          <div className="v2-wrap">
            <article>
              <div className="v2-cta__orbit v2-cta__orbit--lg" aria-hidden="true" />
              <div className="v2-cta__orbit v2-cta__orbit--sm" aria-hidden="true" />
              <div className="v2-cta__glow" aria-hidden="true" />
              <div className="v2-cta__body">
                <p className="v2-eyebrow is-light">{letsTalk}</p>
                <h2>
                  {copy.ctaTitle}
                  <br />
                  <span>{copy.ctaAccent}</span>
                </h2>
                <p>{copy.ctaCopy}</p>
                <div className="v2-actions">
                  <Link href={demoPath} className="v2-btn v2-btn-light">
                    {bookDemo}
                    <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                  <Link href={copy.siblingHref} className="v2-btn v2-btn-ghost">
                    {copy.siblingCta}
                    <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <ul className="v2-cta__proof">
                {proof.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong>
                    <span>{item.copy}</span>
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

export async function ProductHubPage({
  id,
  locale = routing.defaultLocale,
}: {
  id: "athena" | "resolve";
  locale?: Locale;
}) {
  const tc = await getTranslations({ locale, namespace: "Common" });
  const workflow = getWorkflowSteps(locale);
  const shared = {
    bookDemo: tc("bookDemo"),
    letsTalk: tc("letsTalk"),
    proof: (["demo", "review", "soc2"] as const).map((key) => ({
      title: tc(`proof.${key}.title`),
      copy: tc(`proof.${key}.copy`),
    })),
  };
  const resolveSteps: Step[] = workflow.map((step, index) => ({
    num: step.num,
    title: step.title,
    description: step.description,
    icon: [Plug, RefreshCw, ListChecks, CircleCheck][index] ?? CircleCheck,
  }));

  if (id === "resolve") {
    return (
      <HubFrame
        locale={locale}
        copy={resolveCopy(resolveSteps)}
        board={<ResolveBoard />}
        variant="resolve"
        {...shared}
      />
    );
  }

  return (
    <HubFrame
      locale={locale}
      copy={athenaCopy()}
      board={<AthenaBoard />}
      variant="athena"
      {...shared}
    />
  );
}
