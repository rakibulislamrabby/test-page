"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import {
  ArrowRight,
  Bot,
  Check,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code2,
  GitMerge,
  Link2,
  ListChecks,
  Radar,
  Share2,
  Shield,
  SlidersHorizontal,
  TrendingUp,
  UserRound,
  Users,
} from "lucide-react";
import { demoPath } from "@/lib/site";

type FaqItem = { q: string; a: string };

export function FaqList() {
  const t = useTranslations("HomeInteractive");
  const faqs = t.raw("faq") as FaqItem[];
  const [open, setOpen] = useState(0);

  return (
    <div className="v2-faq__list">
      {faqs.map((item, index) => {
        const expanded = open === index;
        return (
          <div key={index} className={expanded ? "is-open" : undefined}>
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? -1 : index)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              {item.q}
              <i aria-hidden="true" />
            </button>
            {expanded ? <p>{item.a}</p> : null}
          </div>
        );
      })}
    </div>
  );
}

type ChipTone = "red" | "green" | "amber" | "navy";
type AgentIcon = ComponentType<{ size?: number; strokeWidth?: number }>;

type ExampleText = {
  title: string;
  badge: string;
  left: { label: string; value: string };
  right: { label: string; value: string };
  rows: Record<string, { agent: string; title: string; detail: string; chip: string }>;
  status: string;
  cta: string;
};

type TabText = {
  label: string;
  points: Record<string, { title: string; copy: string; example: ExampleText }>;
};

const CYCLE_MS = 4800;

const workflowTabs = [
  {
    id: "shared",
    points: [
      {
        id: "picture",
        icon: Share2,
        example: {
          badgeTone: "red" as ChipTone,
          leftMuted: true,
          rows: [
            { id: "sast", icon: Code2, tone: "green" as ChipTone },
            { id: "dast", icon: Radar, tone: "red" as ChipTone },
            { id: "waf", icon: Shield, tone: "amber" as ChipTone },
            { id: "cloud", icon: Cloud, tone: "amber" as ChipTone },
          ],
        },
      },
      {
        id: "ranked",
        icon: TrendingUp,
        example: {
          badgeTone: "navy" as ChipTone,
          leftMuted: true,
          rows: [
            { id: "sast", icon: Code2, tone: "green" as ChipTone },
            { id: "dast", icon: Radar, tone: "green" as ChipTone },
            { id: "waf", icon: Shield, tone: "amber" as ChipTone },
            { id: "risk", icon: TrendingUp, tone: "navy" as ChipTone },
          ],
        },
      },
      {
        id: "trusted",
        icon: Users,
        example: {
          badgeTone: "navy" as ChipTone,
          leftMuted: false,
          rows: [
            { id: "q1", icon: Code2, tone: "navy" as ChipTone },
            { id: "q2", icon: Cloud, tone: "amber" as ChipTone },
            { id: "q3", icon: Link2, tone: "amber" as ChipTone },
            { id: "team", icon: Users, tone: "green" as ChipTone },
          ],
        },
      },
    ],
  },
  {
    id: "modules",
    points: [
      {
        id: "agents",
        icon: Bot,
        example: {
          badgeTone: "navy" as ChipTone,
          leftMuted: false,
          rows: [
            { id: "sast", icon: Code2, tone: "green" as ChipTone },
            { id: "dast", icon: Radar, tone: "green" as ChipTone },
            { id: "waf", icon: Shield, tone: "green" as ChipTone },
            { id: "api", icon: Link2, tone: "green" as ChipTone },
          ],
        },
      },
      {
        id: "realtime",
        icon: Share2,
        example: {
          badgeTone: "green" as ChipTone,
          leftMuted: false,
          rows: [
            { id: "sast", icon: Code2, tone: "green" as ChipTone },
            { id: "dast", icon: Radar, tone: "green" as ChipTone },
            { id: "waf", icon: Shield, tone: "green" as ChipTone },
            { id: "cloud", icon: Cloud, tone: "amber" as ChipTone },
          ],
        },
      },
      {
        id: "merged",
        icon: GitMerge,
        example: {
          badgeTone: "navy" as ChipTone,
          leftMuted: false,
          rows: [
            { id: "sast", icon: Code2, tone: "green" as ChipTone },
            { id: "dast", icon: Radar, tone: "green" as ChipTone },
            { id: "waf", icon: Shield, tone: "green" as ChipTone },
            { id: "cloud", icon: Cloud, tone: "green" as ChipTone },
          ],
        },
      },
    ],
  },
  {
    id: "approval",
    points: [
      {
        id: "review",
        icon: UserRound,
        example: {
          badgeTone: "amber" as ChipTone,
          leftMuted: false,
          rows: [
            { id: "sast", icon: Code2, tone: "green" as ChipTone },
            { id: "dast", icon: Radar, tone: "green" as ChipTone },
            { id: "waf", icon: Shield, tone: "green" as ChipTone },
            { id: "gate", icon: UserRound, tone: "amber" as ChipTone },
          ],
        },
      },
      {
        id: "override",
        icon: SlidersHorizontal,
        example: {
          badgeTone: "amber" as ChipTone,
          leftMuted: false,
          rows: [
            { id: "risk", icon: TrendingUp, tone: "amber" as ChipTone },
            { id: "asset", icon: SlidersHorizontal, tone: "navy" as ChipTone },
            { id: "sast", icon: Code2, tone: "green" as ChipTone },
            { id: "owner", icon: Users, tone: "green" as ChipTone },
          ],
        },
      },
      {
        id: "route",
        icon: ListChecks,
        example: {
          badgeTone: "green" as ChipTone,
          leftMuted: false,
          rows: [
            { id: "owner", icon: Users, tone: "navy" as ChipTone },
            { id: "sast", icon: Code2, tone: "green" as ChipTone },
            { id: "retest", icon: ListChecks, tone: "amber" as ChipTone },
            { id: "gate", icon: UserRound, tone: "green" as ChipTone },
          ],
        },
      },
    ],
  },
] as const;

const MOBILE_FLOW_MQ = "(max-width: 720px)";

export function WorkflowPanel() {
  const t = useTranslations("HomeInteractive");
  const [tabId, setTabId] = useState<(typeof workflowTabs)[number]["id"]>("shared");
  const [child, setChild] = useState(0);
  const [paused, setPaused] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const pausedRef = useRef(false);
  const caseRef = useRef<HTMLElement>(null);
  const tab = workflowTabs.find((item) => item.id === tabId) ?? workflowTabs[0];
  const selected = tab.points[child] ?? tab.points[0];
  const example = selected.example;
  const tabText = t.raw(`workflow.tabs.${tab.id}`) as TabText;
  const pointText = tabText.points[selected.id];
  const exampleText = pointText.example;

  pausedRef.current = paused;

  const selectPoint = (index: number) => {
    setChild(index);
    // On mobile the example panel is below the cards — scroll it into view on tap.
    if (!autoPlay) {
      window.requestAnimationFrame(() => {
        caseRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  };

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia(MOBILE_FLOW_MQ);
    const sync = () => setAutoPlay(!motion.matches && !mobile.matches);
    sync();
    motion.addEventListener("change", sync);
    mobile.addEventListener("change", sync);
    return () => {
      motion.removeEventListener("change", sync);
      mobile.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    setChild(0);
    setPaused(false);
  }, [tabId]);

  useEffect(() => {
    if (!autoPlay) return undefined;
    const id = window.setInterval(() => {
      if (pausedRef.current) return;
      setChild((index) => (index + 1) % tab.points.length);
    }, CYCLE_MS);
    return () => window.clearInterval(id);
  }, [autoPlay, tabId, tab.points.length, child]);

  return (
    <div
      className={`v2-flow${paused ? " is-paused" : ""}${autoPlay ? "" : " is-manual"}`}
      onMouseEnter={() => {
        if (autoPlay) setPaused(true);
      }}
      onMouseLeave={() => {
        if (autoPlay) setPaused(false);
      }}
    >
      <div className="v2-tabs" role="tablist" aria-label={t("workflow.aria")}>
        {workflowTabs.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`wf-tab-${item.id}`}
            aria-selected={tabId === item.id}
            aria-controls="wf-panel"
            className={tabId === item.id ? "is-on" : undefined}
            onClick={() => setTabId(item.id)}
          >
            {(t.raw(`workflow.tabs.${item.id}`) as TabText).label}
          </button>
        ))}
      </div>
      <div className="v2-flow__grid" id="wf-panel" role="tabpanel" aria-labelledby={`wf-tab-${tab.id}`}>
        <div className="v2-flow__points" role="tablist" aria-label={t("workflow.detailsAria", { label: tabText.label })}>
          {tab.points.map((point, index) => {
            const Icon = point.icon;
            const on = index === child;
            const text = tabText.points[point.id];
            return (
              <button
                key={point.id}
                type="button"
                role="tab"
                aria-selected={on}
                className={on ? "is-on" : undefined}
                onClick={() => selectPoint(index)}
              >
                <span className="v2-flow__ic" aria-hidden="true">
                  <Icon size={18} strokeWidth={1.7} />
                </span>
                <span>
                  <strong>{text.title}</strong>
                  <small>{text.copy}</small>
                </span>
                {on && autoPlay ? <i className="v2-flow__progress" aria-hidden="true" /> : null}
              </button>
            );
          })}
        </div>
        <article className="v2-case" ref={caseRef} id="wf-case">
          <div className="v2-case__top">
            <div>
              <p className="v2-case__note">{t("workflow.note")}</p>
              <h3>{exampleText.title}</h3>
            </div>
            <span className={`v2-chip is-${example.badgeTone}`}>{exampleText.badge}</span>
          </div>
          <div className="v2-case__scores">
            <div>
              <small>{exampleText.left.label}</small>
              <strong className={example.leftMuted ? "is-muted" : undefined}>{exampleText.left.value}</strong>
            </div>
            <i aria-hidden="true">
              <ArrowRight size={16} strokeWidth={1.8} />
            </i>
            <div className="is-hot">
              <small>{exampleText.right.label}</small>
              <strong>{exampleText.right.value}</strong>
            </div>
          </div>
          <ul>
            {example.rows.map((row) => {
              const Icon: AgentIcon = row.icon;
              const text = exampleText.rows[row.id];
              return (
                <li key={row.id}>
                  <span className="v2-case__agent">
                    <Icon size={14} strokeWidth={1.8} />
                    {text.agent}
                  </span>
                  <div>
                    <b>{text.title}</b>
                    <small>{text.detail}</small>
                  </div>
                  <em className={`v2-chip is-${row.tone}`}>{text.chip}</em>
                </li>
              );
            })}
          </ul>
          <div className="v2-case__foot">
            <p>
              <Check size={16} strokeWidth={2} />
              {exampleText.status}
            </p>
            <Link href={demoPath} className="v2-btn">
              {exampleText.cta}
              <ArrowRight size={16} strokeWidth={2} />
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}

type Quote = { quote: string; initials: string; role: string; company: string };

export function QuotesPanel() {
  const t = useTranslations("HomeInteractive");
  const quotes = t.raw("quotes.items") as Quote[];
  const [active, setActive] = useState(0);
  const featured = quotes[active];
  const sides = quotes.filter((_, index) => index !== active);
  const total = String(quotes.length).padStart(2, "0");
  const current = String(active + 1).padStart(2, "0");

  const go = (delta: number) => {
    setActive((index) => (index + delta + quotes.length) % quotes.length);
  };

  return (
    <div className="v2-quotes">
      <article className="v2-quotes__feature">
        <span className="v2-quotes__mark" aria-hidden="true">
          “
        </span>
        <p>{featured.quote}</p>
        <div className="v2-quotes__bar">
          <div className="v2-quotes__who">
            <b>{featured.initials}</b>
            <div>
              <strong>{featured.role}</strong>
              <small>{featured.company}</small>
            </div>
          </div>
          <div className="v2-quotes__nav">
            <button type="button" aria-label={t("quotes.previous")} onClick={() => go(-1)}>
              <ChevronLeft size={18} strokeWidth={1.8} />
            </button>
            <button type="button" aria-label={t("quotes.next")} onClick={() => go(1)}>
              <ChevronRight size={18} strokeWidth={1.8} />
            </button>
            <em>
              {current} / {total}
            </em>
          </div>
        </div>
      </article>
      <div className="v2-quotes__side">
        {sides.map((item) => (
          <button
            key={item.initials}
            type="button"
            className="v2-quotes__card"
            onClick={() => setActive(quotes.findIndex((quote) => quote.initials === item.initials))}
          >
            <p>“{item.quote}”</p>
            <div className="v2-quotes__who">
              <b>{item.initials}</b>
              <div>
                <strong>{item.role}</strong>
                <small>{item.company}</small>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
