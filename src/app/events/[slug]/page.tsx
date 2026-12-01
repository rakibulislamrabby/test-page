import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EventPageV2 } from "@/components/v2-component/events/EventPageV2";
import { JsonLd } from "@/components/seo/JsonLd";
import { eventPages, getEventPage, type EventPageContent } from "@/content/events";
import { readLocale, type LocaleParams } from "@/i18n/params";
import { localePath, type Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";

interface EventPageProps {
  params: LocaleParams<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return eventPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: EventPageProps): Promise<Metadata> {
  const { slug } = await params;
  const locale = await readLocale(params);
  const page = getEventPage(slug, locale);
  if (!page) return { title: "Event Not Found" };

  const seo = page.recap?.seo ?? page.seo;
  return buildPageMetadata({
    title: seo.title,
    description: seo.description,
    path: `/events/${page.slug}`,
    ogImage: page.recap?.hero.srcLarge ?? page.session.poster.src,
    keywords: seo.keywords,
    locale,
  });
}

function eventJsonLd(page: EventPageContent, locale: Locale) {
  const { event, session, speaker } = page;
  const place = {
    "@type": "Place",
    name: "Sands Expo and Convention Centre",
    address: {
      "@type": "PostalAddress",
      streetAddress: "10 Bayfront Avenue",
      addressLocality: "Singapore",
      postalCode: "018956",
      addressCountry: "SG",
    },
  };

  const { recap } = page;
  const images = recap
    ? [recap.hero, recap.speaker.photo, recap.conversations.feature, recap.team.photo].map((photo) =>
        absoluteUrl(photo.srcLarge),
      )
    : [absoluteUrl(session.poster.src)];

  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: `${session.title} ${session.titleEmphasis}: ${session.subtitle}`,
    description: recap?.speaker.description ?? session.abstract[0],
    startDate: session.startsAt,
    endDate: session.endsAt,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    url: absoluteUrl(localePath(locale, `/events/${page.slug}`)),
    image: images,
    location: { ...place, name: `${session.room}, ${place.name}` },
    performer: {
      "@type": "Person",
      name: speaker.name,
      jobTitle: speaker.role,
      worksFor: { "@type": "Organization", name: speaker.company },
    },
    organizer: {
      "@type": "Organization",
      name: siteConfig.legalName,
      url: siteConfig.url,
    },
    superEvent: {
      "@type": "Event",
      name: event.name,
      startDate: event.startsAt,
      endDate: event.endsAt,
      url: event.externalUrl,
      location: place,
    },
  };
}

export default async function EventPage({ params }: EventPageProps) {
  const { slug } = await params;
  const locale = await readLocale(params);
  const page = getEventPage(slug, locale);
  if (!page) notFound();

  return (
    <>
      <JsonLd data={eventJsonLd(page, locale)} />
      <EventPageV2 content={page} locale={locale} />
    </>
  );
}
