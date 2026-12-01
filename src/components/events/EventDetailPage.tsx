import Image from "next/image";
import { ArrowRight, ArrowUpRight, CalendarPlus } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { LucideIcon } from "@/components/LucideIcon";
import { googleCalendarUrl, type EventPageContent } from "@/content/events";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { demoPath } from "@/lib/site";
import "./EventDetailPage.css";

interface EventDetailPageProps {
  content: EventPageContent;
  locale?: Locale;
}

export async function EventDetailPage({
  content,
  locale = routing.defaultLocale,
}: EventDetailPageProps) {
  const { event, session, speaker } = content;
  const t = await getTranslations({ locale, namespace: "Event" });
  const calendarUrl = googleCalendarUrl(content);

  const eventFacts = [
    { icon: "calendar-days", label: t("info.dates"), value: event.dates, note: event.days },
    { icon: "clock", label: t("info.hours"), value: event.hours, note: t("info.hoursNote") },
    { icon: "map-pin", label: t("info.venue"), value: event.venue, note: event.address },
  ];

  const sessionFacts = [
    { icon: "calendar-days", label: t("about.date"), value: `${session.weekday}, ${session.date}` },
    { icon: "clock", label: t("about.time"), value: `${session.time} ${session.timezone}` },
    { icon: "map-pin", label: t("about.location"), value: `${session.room}, ${session.venue}` },
    { icon: "layers", label: t("about.track"), value: session.track },
    { icon: "signal", label: t("about.level"), value: session.level },
    { icon: "mic", label: t("about.format"), value: session.format },
  ];

  return (
    <div className="event-page">
      <section className="event-hero">
        <div className="event-hero__glow" aria-hidden />
        <div className="event-hero__grid-bg" aria-hidden />
        <div className="section-inner event-hero__inner">
          <div className="event-hero__copy fade">
            <a
              href={event.externalUrl}
              className="event-hero__logo"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("officialSite", { name: event.name })}
            >
              <Image
                src={event.logo.src}
                alt={event.logo.alt}
                width={event.logo.width}
                height={event.logo.height}
                priority
                sizes="240px"
              />
            </a>

            <div className="event-hero__tags">
              <span className="event-hero__tag event-hero__tag--live">
                <span className="event-hero__tag-dot" aria-hidden />
                {session.kicker}
              </span>
              <span className="event-hero__tag">{session.level}</span>
            </div>

            <h1 className="event-hero__title">
              {session.title} <span>{session.titleEmphasis}</span>
            </h1>
            <p className="event-hero__subtitle">{session.subtitle}</p>

            <ul className="event-hero__meta">
              <li>
                <LucideIcon name="calendar-days" size={16} />
                <span>
                  <strong>
                    {session.weekday}, {session.date}
                  </strong>
                </span>
              </li>
              <li>
                <LucideIcon name="clock" size={16} />
                <span>
                  <strong>{session.time}</strong> {session.timezone}
                </span>
              </li>
              <li>
                <LucideIcon name="map-pin" size={16} />
                <span>
                  <strong>{session.room}</strong>
                  <span className="event-hero__meta-sub">{session.venue}</span>
                </span>
              </li>
            </ul>

            <div className="event-hero__actions">
              <a
                href={calendarUrl}
                className="v2-btn v2-btn-light"
                target="_blank"
                rel="noopener noreferrer"
              >
                <CalendarPlus size={16} strokeWidth={1.75} aria-hidden="true" />
                {t("addToCalendar")}
              </a>
              <Link href={demoPath} className="v2-btn v2-btn-ghost">
                {t("meetAtBooth", { booth: event.booth })}
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="event-hero__visual fade">
            <div className="event-hero__poster">
              <Image
                src={session.poster.src}
                alt={session.poster.alt}
                width={session.poster.width}
                height={session.poster.height}
                priority
                sizes="(max-width: 960px) 90vw, 460px"
              />
            </div>
            <div className="event-hero__booth-chip">
              <span className="event-hero__booth-label">{t("visitUs")}</span>
              <span className="event-hero__booth-value">{t("booth", { booth: event.booth })}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="event-info" aria-labelledby="event-info-title">
        <div className="section-inner">
          <div className="event-info__card fade">
            <div className="event-info__head">
              <div>
                <p className="event-info__label">{t("info.label")}</p>
                <h2 id="event-info-title" className="event-info__title">
                  {t("info.title", { name: event.name })}
                </h2>
              </div>
              <a
                href={event.externalUrl}
                className="event-info__link"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("info.visit")}
                <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
            <dl className="event-info__facts">
              {eventFacts.map((fact) => (
                <div key={fact.label} className="event-info__fact">
                  <span className="event-info__icon">
                    <LucideIcon name={fact.icon} size={18} />
                  </span>
                  <div>
                    <dt>{fact.label}</dt>
                    <dd>
                      {fact.value}
                      <span>{fact.note}</span>
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="event-section">
        <div className="section-inner event-about">
          <div className="event-about__copy fade">
            <p className="overline">{t("about.overline")}</p>
            <h2 className="event-section__title">{session.heading}</h2>
            {session.abstract.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="event-about__p">
                {paragraph}
              </p>
            ))}
          </div>

          <aside className="event-facts fade" aria-label={t("about.details")}>
            <p className="event-facts__label">{t("about.details")}</p>
            <dl className="event-facts__list">
              {sessionFacts.map((fact) => (
                <div key={fact.label} className="event-facts__row">
                  <dt>
                    <LucideIcon name={fact.icon} size={14} />
                    {fact.label}
                  </dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <a
              href={calendarUrl}
              className="event-facts__calendar"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("about.addToGoogleCalendar")}
              <LucideIcon name="arrow-up-right" size={14} />
            </a>
          </aside>
        </div>
      </section>

      <section className="event-section event-section--tint">
        <div className="section-inner">
          <div className="event-section__head fade">
            <p className="overline">{t("takeaways.overline")}</p>
            <h2 className="event-section__title">{t("takeaways.title")}</h2>
          </div>
          <div className="event-takeaways fade">
            {session.takeaways.map((item, index) => (
              <article key={item.title} className="event-takeaway">
                <div className="event-takeaway__top">
                  <span className="event-takeaway__icon">
                    <LucideIcon name={item.icon} size={18} />
                  </span>
                  <span className="event-takeaway__index">0{index + 1}</span>
                </div>
                <h3 className="event-takeaway__title">{item.title}</h3>
                <p className="event-takeaway__body">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="event-section">
        <div className="section-inner">
          <div className="event-section__head fade">
            <p className="overline">{t("speaker.overline")}</p>
          </div>
          <article className="event-speaker fade">
            <div className="event-speaker__photo">
              <Image
                src={speaker.photo}
                alt={speaker.name}
                width={160}
                height={160}
                sizes="160px"
              />
            </div>
            <div className="event-speaker__body">
              <h2 className="event-speaker__name">{speaker.name}</h2>
              <p className="event-speaker__role">
                {speaker.role}, {speaker.company}
              </p>
              <div className="event-speaker__highlights">
                {speaker.highlights.map((item) => (
                  <span key={item} className="event-speaker__pill">
                    {item}
                  </span>
                ))}
              </div>
              {speaker.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="event-speaker__bio">
                  {paragraph}
                </p>
              ))}
              <a
                href={speaker.linkedIn}
                className="event-speaker__linkedin"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src="/assets/logos/linkedin-logo.svg"
                  alt=""
                  width={16}
                  height={16}
                />
                {t("speaker.linkedIn")}
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="event-section event-section--cta">
        <div className="section-inner">
          <div className="event-cta fade">
            <div className="event-cta__grid" aria-hidden />
            <div className="event-cta__copy">
              <p className="event-cta__kicker">
                {event.name} · {event.dates}
              </p>
              <h2 className="event-cta__title">
                {t.rich("cta.title", {
                  booth: event.booth,
                  span: (chunks) => <span>{chunks}</span>,
                })}
              </h2>
              <p className="event-cta__sub">
                {t("cta.sub", { hours: event.hours, venue: event.venue })}
              </p>
            </div>
            <div className="event-cta__actions">
              <Link href={demoPath} className="v2-btn v2-btn-light">
                {t("cta.bookMeeting")}
                <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <a
                href={event.externalUrl}
                className="v2-btn v2-btn-ghost"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("cta.website")}
                <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
