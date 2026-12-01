import type { ReactNode } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CircleCheck,
  MapPin,
  Microscope,
  RefreshCw,
  Unlink,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { V2Footer } from "@/components/v2-component/chrome/V2Footer";
import { V2Header } from "@/components/v2-component/chrome/V2Header";
import { SectionHead } from "@/components/v2-component/booking/PartnerPageV2";
import { getFounder, getOffices } from "@/content/about-data";
import { getTeamMembers, type teamMembers } from "@/content/team-data";
import { Link } from "@/i18n/navigation";
import { demoPath } from "@/lib/site";
import { CountryFlags } from "./CountryFlags";
import "../home/home.css";
import "./company-page.css";
import { routing, type Locale } from "@/i18n/routing";

const foundations = [
  { key: "research", icon: Microscope },
  { key: "challenge", icon: Unlink },
  { key: "focus", icon: RefreshCw },
] as const;

type Person = (typeof teamMembers)[number];

function PersonCard({
  person,
  linkedInAria,
  priority = false,
}: {
  person: Person;
  linkedInAria: string;
  priority?: boolean;
}) {
  return (
    <article className="v2-co-person">
      <div className="v2-co-person__photo">
        <Image
          src={person.photo}
          alt={person.name}
          fill
          sizes="(max-width: 720px) 152px, 220px"
          priority={priority}
          style={{
            ...("photoPosition" in person ? { objectPosition: person.photoPosition } : null),
            ...("photoZoom" in person
              ? { transform: `scale(${person.photoZoom.scale})`, transformOrigin: person.photoZoom.origin }
              : null),
          }}
        />
      </div>
      <div className="v2-co-person__body">
        <p className="v2-co-person__loc">
          {"logo" in person.location ? (
            <>
              <Image
                src={person.location.logo}
                alt=""
                width={32}
                height={32}
                className="v2-co-loc-logo"
              />
              {person.location.name}
            </>
          ) : (
            <>
              <CountryFlags codes={person.location.codes} />
              {person.location.name}
            </>
          )}
        </p>
        <h3>{person.name}</h3>
        <p className="v2-co-person__role">{person.role}</p>
        <p className="v2-co-person__bio">{person.bio}</p>
        <a
          href={person.linkedIn}
          target="_blank"
          rel="noopener noreferrer"
          className="v2-co-person__in"
          aria-label={linkedInAria}
        >
          <span aria-hidden="true">in</span>
          LinkedIn
        </a>
      </div>
    </article>
  );
}

export async function CompanyPageV2({ locale = routing.defaultLocale }: { locale?: Locale }) {
  const t = await getTranslations({ locale, namespace: "Company" });
  const common = await getTranslations({ locale, namespace: "Common" });
  const founder = getFounder(locale);
  const offices = getOffices(locale);
  const teamMembers = getTeamMembers(locale);
  const leadership = teamMembers.filter((person) => person.group === "leadership");
  const customerTeam = teamMembers.filter((person) => person.group === "customer");
  const channelTeam = teamMembers.filter((person) => person.group === "channel");
  const span = (chunks: ReactNode) => <span>{chunks}</span>;
  const br = () => <br />;

  return (
    <div className="v2" lang={locale}>
      <V2Header />
      <main>
        <section className="v2-co-hero" aria-labelledby="company-title">
          <div className="v2-hero__grid" aria-hidden="true" />
          <div className="v2-hero__glow v2-hero__glow-a" aria-hidden="true" />
          <div className="v2-hero__glow v2-hero__glow-b" aria-hidden="true" />
          <div className="v2-wrap v2-co-hero__inner">
            <div className="v2-co-hero__copy">
              <p className="v2-kicker">
                <span>{t("hero.kicker")}</span>
                {t("hero.kickerSub")}
              </p>
              <h1 id="company-title">
                {t.rich("hero.title", { br, em: (chunks) => <em>{chunks}</em> })}
              </h1>
              <p className="v2-co-hero__sub">
                {t("hero.sub")}
              </p>
              <div className="v2-actions">
                <Link href={demoPath} className="v2-btn v2-btn-light">
                  {t("talkToTeam")}
                  <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                </Link>
                <a href="#our-team" className="v2-btn v2-btn-ghost">
                  {t("hero.meetTeam")}
                  <ArrowDown size={16} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </div>

            <ul className="v2-co-panel" aria-label={t("hero.panelAria")}>
              {foundations.map(({ key, icon: Icon }) => (
                <li key={t(`foundations.${key}.label`)}>
                  <span className="v2-co-panel__icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="v2-co-panel__label">{t(`foundations.${key}.label`)}</p>
                    <h2>{t(`foundations.${key}.title`)}</h2>
                    <p>{t(`foundations.${key}.body`)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="v2-section v2-section--white v2-co-purpose">
          <div className="v2-wrap">
            <div className="v2-co-purpose__head">
              <div>
                <p className="v2-eyebrow">{t("purpose.eyebrow")}</p>
                <h2>{t.rich("purpose.title", { br, span })}</h2>
              </div>
              <div className="v2-co-purpose__copy">
                <p>{t("purpose.p1")}</p>
                <p>{t("purpose.p2")}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="v2-section v2-section--white v2-co-story">
          <div className="v2-wrap">
            <SectionHead
              eyebrow={t("story.eyebrow")}
              title={t.rich("story.title", { br, span })}
            />
            <div className="v2-co-story__grid">
              <article className="v2-co-story__card">
                <p className="v2-co-story__label">{t("story.startedLabel")}</p>
                <h3>{t("story.startedTitle")}</h3>
                <p>{t("story.startedBody")}</p>
                <a href="#our-team" className="v2-co-link">
                  {t("hero.meetTeam")} <ArrowDown size={14} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </article>
              <article className="v2-co-story__card is-dark">
                <p className="v2-co-story__label">{t("story.buildingLabel")}</p>
                <h3>{t("story.buildingTitle")}</h3>
                <p>{t("story.buildingBody")}</p>
                <Link href="/solutions" className="v2-co-link">
                  {t("story.explorePlatform")}{" "}
                  <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </article>
            </div>
          </div>
        </section>

        <section className="v2-section v2-section--white v2-co-founder-wrap" id="our-team">
          <div className="v2-wrap">
            <article className="v2-co-founder">
              <div className="v2-co-founder__photo">
                <Image
                  src={founder.photo}
                  alt={founder.name}
                  fill
                  sizes="(max-width: 960px) 100vw, 420px"
                  priority
                />
              </div>
              <div className="v2-co-founder__body">
                <p className="v2-eyebrow">{t("founder.eyebrow")}</p>
                <h2>{founder.name}</h2>
                <p className="v2-co-founder__role">{founder.role}</p>
                <p className="v2-co-founder__lead">{t("founder.bio")}</p>
                <ul className="v2-co-founder__hl">
                  {founder.highlights.map((item) => (
                    <li key={item}>
                      <CircleCheck size={15} strokeWidth={1.75} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href={founder.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="v2-co-person__in"
                  aria-label={t("linkedInAria", { name: founder.name })}
                >
                  <span aria-hidden="true">in</span>
                  LinkedIn
                </a>
              </div>
            </article>
          </div>
        </section>

        <section className="v2-section v2-section--white v2-co-team">
          <div className="v2-wrap">
            <SectionHead
              eyebrow={t("team.eyebrow")}
              title={t.rich("team.title", { br, span })}
              lead={t("team.lead")}
            />
            <div className="v2-co-people">
              {leadership.map((person, index) => (
                <PersonCard
                  key={person.name}
                  person={person}
                  linkedInAria={t("linkedInAria", { name: person.name })}
                  priority={index < 2}
                />
              ))}
            </div>

            <div className="v2-co-team__customer">
              <SectionHead
                eyebrow={t("team.customerEyebrow")}
                title={t("team.customerTitle")}
                lead={t("team.customerLead")}
              />
              <div className="v2-co-people">
                {customerTeam.map((person) => (
                  <PersonCard
                    key={person.name}
                    person={person}
                    linkedInAria={t("linkedInAria", { name: person.name })}
                  />
                ))}
              </div>
            </div>

            <div className="v2-co-team__channel">
              <SectionHead
                eyebrow={t("team.channelEyebrow")}
                title={t("team.channelTitle")}
                lead={t("team.channelLead")}
              />
              <div className="v2-co-people">
                {channelTeam.map((person) => (
                  <PersonCard
                    key={person.name}
                    person={person}
                    linkedInAria={t("linkedInAria", { name: person.name })}
                  />
                ))}
              </div>
            </div>
            <p className="v2-co-more" aria-label={t("team.moreAria")}>
              <span>{t("team.more")}</span>
            </p>
          </div>
        </section>

        <section className="v2-co-presence" aria-labelledby="company-presence-title">
          <div className="v2-wrap v2-co-presence__inner">
            <div>
              <p className="v2-eyebrow is-light">{t("presence.eyebrow")}</p>
              <h2 id="company-presence-title">{t.rich("presence.title", { br, span })}</h2>
              <p className="v2-co-presence__lead">{t("presence.lead")}</p>
            </div>
            <div className="v2-co-offices">
              {offices.map((office) => (
                <article key={office.id} className="v2-co-office">
                  <span className="v2-co-office__pin" aria-hidden="true">
                    <MapPin size={18} strokeWidth={1.75} />
                  </span>
                  <p className="v2-co-office__chip">{office.label}</p>
                  <h3>{office.city}</h3>
                  <p className="v2-co-office__addr">{office.address}</p>
                  <a
                    href={office.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="v2-co-link"
                    aria-label={t("presence.mapsAria", { city: office.city })}
                  >
                    {t("presence.openInMaps")} <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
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
                <h2>{t.rich("cta.title", { br, span })}</h2>
                <p>{t("cta.body")}</p>
                <div className="v2-actions">
                  <Link href={demoPath} className="v2-btn v2-btn-light">
                    {t("talkToTeam")}
                    <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                  <Link href={demoPath} className="v2-btn v2-btn-ghost">
                    {t("cta.becomePartner")}
                    <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <ul className="v2-cta__proof">
                <li>
                  <strong>{common("proof.demo.title")}</strong>
                  <span>{common("proof.demo.copy")}</span>
                </li>
                <li>
                  <strong>{common("proof.review.title")}</strong>
                  <span>{common("proof.review.copy")}</span>
                </li>
                <li>
                  <strong>{common("proof.soc2.title")}</strong>
                  <span>{common("proof.soc2.copy")}</span>
                </li>
              </ul>
            </article>
          </div>
        </section>
      </main>
      <V2Footer locale={locale} />
    </div>
  );
}
