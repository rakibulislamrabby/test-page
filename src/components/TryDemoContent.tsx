import Link from "next/link";
import { OutlookBookingPageLayout } from "@/components/booking/OutlookBookingPageLayout";
import { DEMO_BOOKING_URL } from "@/components/booking/OutlookBookingCalendar";
import { DemoResponseStrip } from "@/components/BookDemoCta";

const BULLETS = [
  {
    title: "Too many findings, not enough context",
    body: "Scanners flood your queue with duplicates and noise. We show how Resolve correlates signals into one ranked list.",
  },
  {
    title: "Tools that never talk to each other",
    body: "SAST, DAST, WAF, and cloud each report in isolation. See agents share context so a live probe upgrades a low-priority flaw.",
  },
  {
    title: "Days lost to manual triage",
    body: "Your team should fix risk, not merge spreadsheets. Walk through how Athena cuts triage time with shared agent context.",
  },
  {
    title: "Fixes without proof they worked",
    body: "See retest loops across modules so you know a vulnerability is actually gone before it ships again.",
  },
] as const;

export function TryDemoContent() {
  return (
    <OutlookBookingPageLayout
      headingId="schedule-demo-heading"
      eyebrow="Book a session"
      title="Schedule a"
      titleEm="demo"
      intro="If alert noise, disconnected scanners, and slow triage sound familiar, this session is for you. See how Athena and Resolve turn scattered findings into one queue your team can act on."
      bullets={BULLETS}
      partnersLabel="Why book a demo"
      bookingTitle="Pick a time"
      bookingSub={
        <>
          Choose a slot below. We&apos;ll send a calendar invite with meeting details.
          <DemoResponseStrip />
        </>
      }
      iframeSrc={DEMO_BOOKING_URL}
      iframeTitle="Schedule a demo with Axiler"
      formNote={
        <Link href="/privacy-policy">Privacy Policy</Link>
      }
    />
  );
}
