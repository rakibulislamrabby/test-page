export const govware2026 = {
  name: "GovWare 2026",
  theme: "Cyber at Agentic Velocity",
  fullTheme: "Anchored in Unchanging Principles: Cyber at Agentic Velocity",
  dates: "13–15 October 2026",
  shortDates: "13–15 Oct",
  venue: "Sands Expo & Convention Centre, Singapore",
  shortVenue: "Sands Expo, Singapore",
  booth: "J37",
  externalUrl: "https://www.govware.sg/",
  detailsPath: "/events/govware-2026",
} as const;

export type AnnouncementConfig = {
  id: string;
  label: string;
  message: string;
  shortMessage: string;
  meta: string;
  cta: { label: string; href: string };
  /** ISO timestamp after which the bar is no longer shown. */
  endsAt: string;
};

export const siteAnnouncement: AnnouncementConfig = {
  id: "govware-2026",
  label: govware2026.name,
  message: "See the highlights from Singapore.",
  shortMessage: "Event recap",
  meta: govware2026.shortVenue,
  cta: { label: "Read the recap", href: govware2026.detailsPath },
  endsAt: "2026-10-15T18:00:00+08:00",
};

/** Runs in <head> before paint so an expired bar never flashes. */
export function announcementBootScript(config: AnnouncementConfig): string {
  const endsAt = JSON.stringify(config.endsAt);
  return `(function(){if(Date.now()>Date.parse(${endsAt})){document.documentElement.setAttribute("data-announce-hidden","")}})()`;
}
