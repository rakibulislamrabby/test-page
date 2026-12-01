import Link from "next/link";
import Image from "next/image";
import { Brands } from "@/components/Brands";
import { BookDemoCta } from "@/components/BookDemoCta";
import { LucideIcon } from "@/components/LucideIcon";
import {
  aboutStats,
  founder,
  linkedInJobsUrl,
  offices,
  ventureBackers,
} from "@/content/about-data";
import "./AboutUsPageContent.css";

const values = [
  {
    icon: "target",
    tone: "sky" as const,
    title: "Signal over noise",
    body: "Every feature is judged on whether it helps teams focus on what matters.",
  },
  {
    icon: "shield-check",
    tone: "navy" as const,
    title: "Trust is earned",
    body: "Transparent data practices and a security posture we hold ourselves to.",
  },
  {
    icon: "zap",
    tone: "green" as const,
    title: "Speed matters",
    body: "Time-to-fix is a safety property. We build for faster, verified remediation.",
  },
  {
    icon: "refresh-cw",
    tone: "navy" as const,
    title: "Closing the loop",
    body: "Detection without remediation is a spreadsheet. We ship the full loop.",
  },
] as const;

export function AboutUsPageContent() {
  return (
    <div className="about-page">
      <section className="about-page-hero">
        <div className="about-page-hero__glow" aria-hidden />
        <div className="section-inner about-page-hero__inner fade">
          <span className="tag">About Axiler</span>
          <h1 className="about-page-hero__title">
            Pioneering agentic
            <span> application security</span>
          </h1>
          <p className="about-page-hero__sub">
            From a Singapore garage lab to a two-hub team building Athena and Axiler
            Resolve for security engineers worldwide.
          </p>
        </div>
      </section>

      <section className="about-page__block">
        <div className="section-inner">
          <div className="about-story-grid fade">
            <div className="about-story">
              <p className="overline">Our story</p>
              <h2 className="about-story__title">
                A founder-led vision, built across two hubs
              </h2>
              <p className="about-story__p">
                Axiler began in 2023 as an R&D garage in Singapore, where Jubaer Al Nazi
                prototyped agentic AppSec long before the company was formalized. The
                goal: replace manual triage with proactive, automated defense that
                security teams can trust.
              </p>
              <p className="about-story__p">
                Axiler was founded in 2025. Singapore remains headquarters for R&D and
                product direction. Our development team in Bangladesh builds and ships
                Athena&apos;s agentic modules and Axiler Resolve every day.
              </p>
              <div className="about-stats-row">
                {aboutStats.map((stat) => (
                  <div key={stat.label} className="about-stat">
                    <span className="about-stat__value">{stat.value}</span>
                    <span className="about-stat__label">{stat.label}</span>
                  </div>
                ))}
              </div>
              <div className="about-backing">
                <p className="about-backing__label">Backed by</p>
                <div className="about-backing__list">
                  {ventureBackers.map((backer) => (
                    <a
                      key={backer.id}
                      href={backer.url}
                      className="about-backing__card"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <div className="about-backing__logo-wrap">
                        <Image
                          src={backer.logo}
                          alt={`${backer.name} logo`}
                          width={backer.logoWidth}
                          height={backer.logoHeight}
                          className="about-backing__logo"
                        />
                      </div>
                      <div className="about-backing__copy">
                        <span className="about-backing__name">{backer.name}</span>
                        <span className="about-backing__full">{backer.fullName}</span>
                      </div>
                      <LucideIcon name="arrow-up-right" size={15} className="about-backing__arrow" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <article className="about-founder-card">
              <div className="about-founder-card__head">
                <div className="about-founder-card__avatar">
                  <Image
                    src={founder.photo}
                    alt={founder.name}
                    width={72}
                    height={72}
                    className="about-founder-card__photo"
                  />
                </div>
                <div className="about-founder-card__identity">
                  <h3 className="about-founder-card__name">{founder.name}</h3>
                  <p className="about-founder-card__role">{founder.role}</p>
                  <a
                    href={founder.linkedIn}
                    className="about-founder-card__linkedin"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Image
                      src="/assets/logos/linkedin-logo.svg"
                      alt=""
                      width={16}
                      height={16}
                      className="about-founder-card__linkedin-icon"
                    />
                    LinkedIn
                  </a>
                </div>
              </div>
              <div className="about-founder-card__highlights">
                {founder.highlights.map((item) => (
                  <span key={item} className="about-founder-card__pill">
                    {item}
                  </span>
                ))}
              </div>
              {founder.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="about-founder-card__bio">
                  {paragraph}
                </p>
              ))}
            </article>
          </div>
        </div>
      </section>

      <section className="about-page__block about-page__block--tint">
        <div className="section-inner">
          <div className="about-offices-row fade">
            <p className="about-offices-row__label">Where we work</p>
            {offices.map((office) => (
              <article key={office.id} className="about-office-card">
                <div className="about-office-card__top">
                  <LucideIcon name="map-pin" size={15} />
                  <span className="about-office-card__tag">{office.label}</span>
                </div>
                <h3 className="about-office-card__city">{office.city}</h3>
                <p className="about-office-card__address">{office.address}</p>
                <a
                  href={office.mapsUrl}
                  className="about-office-card__link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google Maps
                  <LucideIcon name="arrow-up-right" size={13} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="about-page__brands">
        <Brands />
      </div>

      <section className="about-page__block">
        <div className="section-inner">
          <div className="about-values-head fade">
            <p className="overline">Our values</p>
            <h2 className="about-values-head__title">How we build</h2>
          </div>
          <div className="about-values-grid fade">
            {values.map((value) => (
              <article key={value.title} className="about-value-card">
                <div className={`about-value-card__icon about-value-card__icon--${value.tone}`}>
                  <LucideIcon name={value.icon} size={18} />
                </div>
                <h3 className="about-value-card__title">{value.title}</h3>
                <p className="about-value-card__body">{value.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-page__block about-page__block--cta">
        <div className="section-inner">
          <div className="about-cta fade">
            <div>
              <h2 className="about-cta__title">Join us in closing the loop</h2>
              <p className="about-cta__sub">
                Hiring security engineers, AI researchers, and GTM builders who believe
                AppSec can be better.
              </p>
            </div>
            <div className="about-cta__actions">
              <a
                href={linkedInJobsUrl}
                className="btn btn-white"
                target="_blank"
                rel="noopener noreferrer"
              >
                <LucideIcon name="briefcase" size={16} />
                View Open Roles
              </a>
              <BookDemoCta variant="white" label="Book a Demo" />
              <Link href="/feature" className="btn btn-ghost-white">
                Explore Platform
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
