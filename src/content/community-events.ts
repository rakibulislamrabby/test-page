import { govware2026 } from "@/content/announcement";

export type CommunityEventType =
  | "webinar"
  | "seminar"
  | "conference"
  | "workshop";

/** Brand tint applied over event photos */
export type CommunityEventImageTone = "sky" | "navy" | "green";

export type CommunityEventPoster = {
  kicker: string;
  event: string;
  headline: string;
  tagline: string;
  details: string[];
};

export type CommunityEventItem = {
  id: string;
  /** Event photo. Omit and pass `poster` for upcoming events without imagery. */
  src?: string;
  alt: string;
  title: string;
  type: CommunityEventType;
  /** Short highlight shown in the left panel */
  summary: string;
  date?: string;
  location?: string;
  featured?: boolean;
  upcoming?: boolean;
  poster?: CommunityEventPoster;
  /** Overrides the section-level CTA for this event */
  cta?: { label: string; href: string };
  /** Shows a Book a Demo button beside the CTA link */
  bookDemo?: boolean;
  /** Brand tint applied over event photos */
  imageTone?: CommunityEventImageTone;
  /** Crop focal point when object-fit: cover */
  imagePosition?: string;
};

export type CommunityEventsSectionConfig = {
  eyebrow?: string;
  title: string;
  titleEmphasis: string;
  description: string;
  items: CommunityEventItem[];
  cta?: { label: string; href: string };
  className?: string;
  id?: string;
};

const defaultImageTone: Record<CommunityEventType, CommunityEventImageTone> = {
  webinar: "sky",
  seminar: "navy",
  conference: "green",
  workshop: "sky",
};

export function getEventImageTone(item: CommunityEventItem): CommunityEventImageTone {
  return item.imageTone ?? defaultImageTone[item.type];
}

/** Default block for the home page. Reuse on about, partner, etc. */
export const homeCommunityEvents: CommunityEventsSectionConfig = {
  eyebrow: "Events & webinars",
  title: "In the room with",
  titleEmphasis: "security leaders",
  description:
    "Conferences, field sessions, and roundtables where we talk agentic AppSec, frontier AI risk, and what it takes to stay ahead of the wave.",
  items: [
    {
      id: "govware-2026",
      alt: `Axiler at ${govware2026.name}, Booth ${govware2026.booth}, ${govware2026.venue}`,
      title: `Join Axiler at ${govware2026.name}`,
      type: "conference",
      upcoming: true,
      summary: `Asia's premier cybersecurity event, themed "${govware2026.theme}". Stop by Booth ${govware2026.booth} for live demos of Athena's agents triaging findings at machine speed, with a human approving every fix.`,
      date: govware2026.dates,
      location: `${govware2026.shortVenue} · Booth ${govware2026.booth}`,
      featured: true,
      imageTone: "sky",
      poster: {
        kicker: "Singapore International Cyber Week",
        event: govware2026.name,
        headline: `Booth ${govware2026.booth}`,
        tagline: govware2026.theme,
        details: [govware2026.dates, govware2026.shortVenue],
      },
      cta: {
        label: "See session details",
        href: govware2026.detailsPath,
      },
      bookDemo: true,
    },
    {
      id: "appsec-webinar-fintech",
      src: "/assets/events/appsec-fintech.png",
      alt: "AppSec webinar slide: Autonomous Application Security for Financial Institutions",
      title: "AppSec Webinar for Fintech",
      type: "webinar",
      summary:
        "An AppSec webinar on autonomous application security for financial institutions. 70+ fintech leaders joined live to talk ranked remediation, agentic modules, and what it takes to keep pace with modern risk.",
      date: "2026",
      location: "Online",
      imageTone: "sky",
      imagePosition: "center center",
    },
    {
      id: "ciso-roundtable-dhaka",
      src: "/assets/events/ciso-roundtable-seminar.png",
      alt: "CISO roundtable seminar in Dhaka with Axiler presenting on frontier AI models",
      title: "CISO Roundtable, Dhaka",
      type: "seminar",
      summary:
        "A closed session with CISOs from Dhaka on Mythos, GPT 5.5, and the frontier AI models reshaping security. The consensus: traditional stacks will not survive the tsunami of autonomous risk without agentic detection and orchestration.",
      date: "2026",
      location: "Dhaka",
      imageTone: "navy",
      imagePosition: "center 30%",
    },
    {
      id: "gitex-singapore",
      src: "/assets/events/gitex-singapore.jpg",
      alt: "Axiler team at GITEX Singapore",
      title: "GITEX Singapore",
      type: "conference",
      summary:
        "Met CISOs and AppSec leads on the floor and walked through how Athena correlates findings across WAF, SAST, and DAST into one ranked queue.",
      date: "2025",
      location: "Singapore",
      imageTone: "sky",
      imagePosition: "center center",
    },
  ],
  cta: {
    label: "Book a live session",
    href: "/book-a-call",
  },
};
