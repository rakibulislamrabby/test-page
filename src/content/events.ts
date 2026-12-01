import { founder } from "@/content/about-data";
import { govware2026 } from "@/content/announcement";
import { govwareRecap, type GovWareRecap } from "@/content/govware-recap";
import { localize } from "@/content/i18n/localize";
import { overlaysFor } from "@/content/i18n/overlays";
import { routing, type Locale } from "@/i18n/routing";

export type EventTakeaway = {
  icon: string;
  title: string;
  body: string;
};

export type EventPageContent = {
  slug: string;
  event: {
    name: string;
    tagline: string;
    dates: string;
    days: string;
    hours: string;
    venue: string;
    address: string;
    booth: string;
    externalUrl: string;
    startsAt: string;
    endsAt: string;
    logo: { src: string; width: number; height: number; alt: string };
  };
  session: {
    kicker: string;
    title: string;
    titleEmphasis: string;
    subtitle: string;
    weekday: string;
    date: string;
    time: string;
    timezone: string;
    startsAt: string;
    endsAt: string;
    room: string;
    venue: string;
    track: string;
    level: string;
    format: string;
    heading: string;
    abstract: string[];
    takeaways: EventTakeaway[];
    poster: { src: string; width: number; height: number; alt: string };
  };
  speaker: {
    name: string;
    role: string;
    company: string;
    photo: string;
    linkedIn: string;
    highlights: readonly string[];
    bio: readonly string[];
  };
  seo: { title: string; description: string; keywords: string[] };
  /** Post-event recap; when set, the page renders the recap instead of the session announcement. */
  recap?: GovWareRecap;
};

const govwareSession: EventPageContent = {
  slug: "govware-2026",
  event: {
    name: govware2026.name,
    tagline: govware2026.fullTheme,
    dates: govware2026.dates,
    days: "Tuesday – Thursday",
    hours: "09:00 – 17:00",
    venue: "Sands Expo & Convention Centre",
    address: "10 Bayfront Avenue, Singapore 018956",
    booth: govware2026.booth,
    externalUrl: govware2026.externalUrl,
    startsAt: "2026-10-13T09:00:00+08:00",
    endsAt: "2026-10-15T17:00:00+08:00",
    logo: {
      src: "/images/GovWare_2026_Full_Colour_Logo-2048x396.jpg",
      width: 2048,
      height: 396,
      alt: "GovWare 2026 Conference and Exhibition",
    },
  },
  session: {
    kicker: "Speaker session",
    title: "Beyond",
    titleEmphasis: "Human Speed",
    subtitle:
      "Why Agentic Security Will Define the Post-Mythos Era of Application Security",
    weekday: "Wed",
    date: "14 Oct 2026",
    time: "16:00 – 16:20",
    timezone: "SGT",
    startsAt: "2026-10-14T16:00:00+08:00",
    endsAt: "2026-10-14T16:20:00+08:00",
    room: "Level B2 | Exhibition Hall",
    venue: "Sands Expo and Convention Centre, Singapore",
    track: "Tech Convergence for Cyber Defence: AI, Quantum, and the Human Factor",
    level: "Operational",
    format: "20-minute talk",
    heading: "Defending at the speed of the attack",
    abstract: [
      "AI-driven development and frontier offensive models are breaking traditional AppSec pipelines. As code generation accelerates deployment beyond human-speed review cycles, autonomous adversaries now chain, weaponize, and exploit vulnerabilities at machine speed, rendering conventional scanning, periodic pentesting, and manual triage dangerously inadequate.",
      "This session introduces Agentic Security: a continuously adaptive defense architecture where autonomous agents collaborate across discovery, prioritization, virtual patching, and remediation in real time. Drawing from large-scale vulnerability research across 500+ global organizations, the talk demonstrates how defenders can cut through alert fatigue, isolate high-fidelity signals, and respond at the speed of the attack.",
    ],
    takeaways: [
      {
        icon: "gauge",
        title: "Why human-speed AppSec breaks",
        body: "Code ships faster than review cycles, while frontier offensive models chain and weaponize vulnerabilities at machine speed.",
      },
      {
        icon: "workflow",
        title: "Agentic Security, explained",
        body: "Autonomous agents collaborating across discovery, prioritization, virtual patching, and remediation in real time.",
      },
      {
        icon: "radar",
        title: "Signal from 500+ organizations",
        body: "Lessons from large-scale vulnerability research on cutting alert fatigue and isolating high-fidelity signals.",
      },
    ],
    poster: {
      src: "/images/govware-jubaer.jpeg",
      width: 800,
      height: 800,
      alt: `${founder.name} speaking on Beyond Human Speed at GovWare 2026, 14 October 2026, 4:00 to 4:20 PM, Exhibition Hall Level B2`,
    },
  },
  speaker: {
    name: founder.name,
    role: founder.role,
    company: "Axiler Pte Ltd",
    photo: founder.photo,
    linkedIn: founder.linkedIn,
    highlights: founder.highlights,
    bio: founder.bio.slice(0, 2),
  },
  seo: {
    title: "Beyond Human Speed at GovWare 2026",
    description:
      "Axiler founder Jubaer Al Nazi speaks at GovWare 2026 on why agentic security will define the post-Mythos era of application security. 14 Oct 2026, 16:00 SGT, Sands Expo Singapore. Visit Booth J37.",
    keywords: [
      "GovWare 2026",
      "Singapore International Cyber Week",
      "agentic security",
      "application security",
      "Axiler",
      "Beyond Human Speed",
    ],
  },
  recap: govwareRecap,
};

export const eventPages: EventPageContent[] = [govwareSession];

export function getEventPage(slug: string, locale: Locale = routing.defaultLocale) {
  const page = eventPages.find((item) => item.slug === slug);
  if (!page) return undefined;
  return localize(page, locale, overlaysFor((o) => o.events?.pages[slug]));
}

export function googleCalendarUrl(page: EventPageContent) {
  const toUtcStamp = (iso: string) =>
    new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${page.session.title} ${page.session.titleEmphasis} · ${page.event.name}`,
    dates: `${toUtcStamp(page.session.startsAt)}/${toUtcStamp(page.session.endsAt)}`,
    details: page.session.subtitle,
    location: `${page.session.room}, ${page.session.venue}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
