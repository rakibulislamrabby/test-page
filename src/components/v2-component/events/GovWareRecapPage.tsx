import { ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { ClientEffects } from "@/components/ClientEffects";
import { V2Footer } from "@/components/v2-component/chrome/V2Footer";
import { V2Header } from "@/components/v2-component/chrome/V2Header";
import { govware2026 } from "@/content/announcement";
import type { GovWareRecap, RecapPhoto } from "@/content/govware-recap";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { PhotoGrid, PhotoReel, RecapMotion, Slideshow } from "./GovWareRecapInteractive";
import "../home/home.css";
import "./govware-recap.css";

function Picture({
  photo,
  sizes,
  priority = false,
  className,
}: {
  photo: RecapPhoto;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      src={photo.srcLarge}
      srcSet={`${photo.src} 800w, ${photo.srcLarge} ${photo.width}w`}
      sizes={sizes}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      style={photo.focus ? { objectPosition: photo.focus } : undefined}
    />
  );
}

export function GovWareRecapPage({
  recap,
  locale = routing.defaultLocale,
}: {
  recap: GovWareRecap;
  locale?: Locale;
}) {
  const { speaker, conversations, giveaway, team, closing } = recap;

  return (
    <div className="v2" lang={locale}>
      <V2Header />
      <main className="gw" lang="en">
        <RecapMotion>
          <section className="gw-hero" aria-labelledby="gw-title">
            <div className="gw-wrap">
              <div className="gw-hero__card">
                <Picture photo={recap.hero} sizes="(max-width: 1240px) 100vw, 1200px" priority className="gw-hero__img" />
                <div className="gw-hero__shade" aria-hidden />
                <div className="gw-hero__content">
                  <div className="gw-lockup">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/Axiler-Logo-use-light.png" alt="Axiler" width={1491} height={533} />
                    <span aria-hidden>×</span>
                    <span className="gw-lockup__govware">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/images/GovWare_2026_Full_Colour_Logo-2048x396.jpg"
                        alt="GovWare 2026"
                        width={2048}
                        height={396}
                      />
                    </span>
                  </div>
                  <p className="gw-eyebrow gw-eyebrow--pill">{recap.eyebrow}</p>
                  <h1 id="gw-title">{recap.title}</h1>
                  <p className="gw-hero__date">
                    <CalendarDays size={16} strokeWidth={2} aria-hidden />
                    {recap.dateline}
                  </p>
                  <a href="#keynote" className="gw-btn">
                    Explore the recap
                    <ArrowDown size={16} strokeWidth={2.2} />
                  </a>
                </div>
              </div>
            </div>

            <div className="gw-stats">
              <div className="gw-wrap">
                <dl className="gw-stats__grid">
                  {recap.stats.map((stat) => (
                    <div key={stat.label}>
                      <dt>{stat.label}</dt>
                      <dd>
                        {typeof stat.value === "number" ? (
                          <span data-count={stat.value}>{stat.value}</span>
                        ) : (
                          stat.value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>

          <section className="gw-intro">
            <div className="gw-wrap">
              <p data-reveal>{recap.intro}</p>
            </div>
          </section>

          <section id="keynote" className="gw-section gw-speaker" aria-labelledby="gw-speaker-title">
            <div className="gw-wrap">
              <header className="gw-head" data-reveal>
                <p className="gw-eyebrow">{speaker.eyebrow}</p>
                <h2 id="gw-speaker-title">{speaker.title}</h2>
              </header>
              <figure className="gw-feature gw-feature--grow">
                <Picture photo={speaker.photo} sizes="(max-width: 1240px) 100vw, 1200px" />
                <figcaption>{speaker.caption}</figcaption>
              </figure>
              <div className="gw-story" data-reveal>
                <blockquote>{speaker.talk}</blockquote>
                <p>{speaker.description}</p>
                <Link href={closing.primary.href} className="gw-btn">
                  {closing.primary.label}
                  <ArrowRight size={16} strokeWidth={2.2} />
                </Link>
              </div>
            </div>
          </section>

          <section className="gw-section gw-convo" aria-labelledby="gw-convo-title">
            <div className="gw-wrap">
              <header className="gw-head" data-reveal>
                <p className="gw-eyebrow">{conversations.eyebrow}</p>
                <h2 id="gw-convo-title">{conversations.title}</h2>
                <p className="gw-lead">{conversations.intro}</p>
              </header>
              <PhotoGrid
                photos={[conversations.feature]}
                className="gw-convo__feature"
                sizes="(max-width: 1240px) 100vw, 1200px"
              />
            </div>
            <PhotoReel photos={conversations.photos} label="Photos from the Axiler booth" />
          </section>

          <section className="gw-band" aria-labelledby="gw-giveaway-title">
            <div className="gw-wrap">
              <div className="gw-split" data-reveal>
                <div className="gw-split__panel">
                  <p className="gw-eyebrow gw-eyebrow--dark">{giveaway.eyebrow}</p>
                  <h2 id="gw-giveaway-title">{giveaway.title}</h2>
                  <p>{giveaway.intro}</p>
                </div>
                <Slideshow photos={giveaway.photos} />
              </div>
            </div>
          </section>

          <section className="gw-section gw-team" aria-labelledby="gw-team-title">
            <div className="gw-wrap">
              <header className="gw-head" data-reveal>
                <p className="gw-eyebrow">{team.eyebrow}</p>
                <h2 id="gw-team-title">{team.caption}</h2>
              </header>
              <PhotoGrid
                photos={[team.photo, ...team.more]}
                className="gw-team__grid"
                sizes="(max-width: 720px) 100vw, min(100vw, 1200px)"
              />
            </div>
          </section>

          <section className="gw-closing" aria-labelledby="gw-closing-title">
            <div className="gw-wrap" data-reveal>
              <h2 id="gw-closing-title">{closing.title}</h2>
              <p>{closing.text}</p>
              <div className="gw-closing__actions">
                <Link href={closing.primary.href} className="gw-btn gw-btn--light">
                  {closing.primary.label}
                  <ArrowRight size={16} strokeWidth={2.2} />
                </Link>
                <Link href={closing.secondary.href} className="gw-btn gw-btn--ghost">
                  {closing.secondary.label}
                  <ArrowUpRight size={16} strokeWidth={2.2} />
                </Link>
              </div>
              <p className="gw-closing__meta">
                <MapPin size={14} strokeWidth={2} aria-hidden />
                <span>
                  {govware2026.venue} · Booth {govware2026.booth}
                </span>
              </p>
            </div>
          </section>
        </RecapMotion>
      </main>
      <V2Footer locale={locale} />
      <ClientEffects />
    </div>
  );
}
