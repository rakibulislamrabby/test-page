import type { ReactNode } from "react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import {
  ArrowUpRight,
  GraduationCap,
  Handshake,
  Layers,
  Megaphone,
  Package,
  Plus,
  Wrench,
} from "lucide-react";
import { V2Footer } from "@/components/v2-component/chrome/V2Footer";
import { V2Header } from "@/components/v2-component/chrome/V2Header";
import { V2BookingCard } from "@/components/v2-component/booking/V2BookingCard";
import { PARTNER_BOOKING_URL } from "@/components/booking/OutlookBookingCalendar";
import { getListedPartners } from "@/content/partners-data";
import { siteConfig } from "@/lib/site";
import "../home/home.css";
import "./booking-pages.css";
import { routing, type Locale } from "@/i18n/routing";

const BOOKING_ID = "partner-booking";

type CopyItem = { title: string; body: string };

const partnerTypeIcons = [Handshake, Layers] as const;

const benefitMeta = [
  { n: "01", icon: Package },
  { n: "02", icon: GraduationCap },
  { n: "03", icon: Megaphone },
  { n: "04", icon: Wrench },
] as const;

export async function PartnerPageV2({ locale = routing.defaultLocale }: { locale?: Locale }) {
  const t = await getTranslations({ locale, namespace: "Partner" });
  const common = await getTranslations({ locale, namespace: "Common" });
  const listedPartners = getListedPartners(locale);
  const partnerTypes = (t.raw("hero.types") as CopyItem[]).map((item, i) => ({
    ...item,
    icon: partnerTypeIcons[i],
  }));
  const benefits = (t.raw("benefits.items") as CopyItem[]).map((item, i) => ({
    ...item,
    ...benefitMeta[i],
  }));
  const bookingTitle = t("card.title");

  return (
    <div className="v2" lang={locale}>
      <V2Header />
      <main>
        <section className="v2-book-hero">
          <div className="v2-hero__grid" aria-hidden="true" />
          <div className="v2-hero__glow v2-hero__glow-a" aria-hidden="true" />
          <div className="v2-hero__glow v2-hero__glow-b" aria-hidden="true" />
          <div className="v2-wrap v2-book-hero__inner">
            <div className="v2-book-hero__copy">
              <p className="v2-kicker">
                <span>{t("hero.kickerTag")}</span>
                {t("hero.kicker")}
              </p>
              <h1>
                {t("hero.title")}
                <span>{t("hero.titleAccent")}</span>
              </h1>
              <p className="v2-book-hero__sub">
                {t("hero.sub")}
              </p>
              <ul className="v2-book-points">
                {partnerTypes.map(({ title, body, icon: Icon }) => (
                  <li key={title}>
                    <i aria-hidden="true">
                      <Icon size={18} strokeWidth={1.75} />
                    </i>
                    <div>
                      <strong>{title}</strong>
                      <span>{body}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <V2BookingCard
              id={BOOKING_ID}
              kind="partner"
              title={bookingTitle}
              subtitle={t("card.subtitle")}
              src={PARTNER_BOOKING_URL}
              iframeTitle={t("card.iframeTitle")}
              locale={locale}
            />
          </div>
        </section>

        <section className="v2-section">
          <div className="v2-wrap">
            <SectionHead
              eyebrow={t("benefits.eyebrow")}
              title={t.rich("benefits.title", { span: (chunks) => <span>{chunks}</span> })}
              lead={
                <>
                  {t("benefits.leadBefore")}{" "}
                  <a className="v2-book-head__lead" href={`mailto:${siteConfig.email}`}>
                    {siteConfig.email}
                  </a>
                  {t("benefits.leadAfter")}
                </>
              }
            />
            <ul className="v2-book-benefits">
              {benefits.map(({ n, title, body, icon: Icon }) => (
                <li key={title}>
                  <div className="v2-book-benefits__top">
                    <span className="v2-book-tile" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.75} />
                    </span>
                    <em>{n}</em>
                  </div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="v2-section v2-section--white">
          <div className="v2-wrap">
            <SectionHead
              eyebrow={t("network.eyebrow")}
              title={t.rich("network.title", { span: (chunks) => <span>{chunks}</span> })}
              lead={t("network.lead")}
            />
            <ul className="v2-book-partners">
              {listedPartners.map((partner) => (
                <li key={partner.url}>
                  <a
                    href={partner.url}
                    className="v2-book-partners__card"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div className="v2-book-partners__logo">
                      <Image
                        src={partner.logo}
                        alt={t("network.logoAlt", { name: partner.name })}
                        width={partner.logoWidth}
                        height={partner.logoHeight}
                      />
                    </div>
                    <h3>{partner.name}</h3>
                    <span className="v2-book-partners__url">
                      {partner.url.replace("https://", "")}
                      <ArrowUpRight size={12} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <p>{partner.description}</p>
                  </a>
                </li>
              ))}
              <li>
                <a href={`#${BOOKING_ID}`} className="v2-book-partners__card is-empty">
                  <span className="v2-book-tile" aria-hidden="true">
                    <Plus size={20} strokeWidth={1.75} />
                  </span>
                  <h3>{t("network.emptyTitle")}</h3>
                  <p>{t("network.emptyBody")}</p>
                </a>
              </li>
            </ul>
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
                <h2>
                  {t.rich("cta.title", {
                    br: () => <br />,
                    span: (chunks) => <span>{chunks}</span>,
                  })}
                </h2>
                <p>{t("cta.body")}</p>
                <div className="v2-actions">
                  <a href={`#${BOOKING_ID}`} className="v2-btn v2-btn-light">
                    {bookingTitle}
                  </a>
                  <a href={`mailto:${siteConfig.email}`} className="v2-btn v2-btn-ghost">
                    {t("cta.email")}
                  </a>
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

export function SectionHead({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
}) {
  return (
    <div className="v2-head">
      <div>
        <p className="v2-eyebrow">
          {eyebrow}
        </p>
        <h2>{title}</h2>
      </div>
      {lead ? <p>{lead}</p> : null}
    </div>
  );
}
