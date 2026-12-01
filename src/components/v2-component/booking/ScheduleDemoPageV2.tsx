import { ListOrdered, Network, ShieldCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { V2Footer } from "@/components/v2-component/chrome/V2Footer";
import { V2Header } from "@/components/v2-component/chrome/V2Header";
import { V2BookingCard } from "@/components/v2-component/booking/V2BookingCard";
import { SectionHead } from "@/components/v2-component/booking/PartnerPageV2";
import { DEMO_BOOKING_URL } from "@/components/booking/OutlookBookingCalendar";
import "../home/home.css";
import "./booking-pages.css";
import { routing, type Locale } from "@/i18n/routing";

const demoPointIcons = [Network, ListOrdered, ShieldCheck] as const;

export async function ScheduleDemoPageV2({ locale = routing.defaultLocale }: { locale?: Locale }) {
  const t = await getTranslations({ locale, namespace: "Booking" });
  const common = await getTranslations({ locale, namespace: "Common" });
  const demoPoints = (t.raw("hero.points") as { title: string; body: string }[]).map(
    (item, i) => ({ ...item, icon: demoPointIcons[i] }),
  );
  const stats = [
    { value: common("proof.demo.title"), label: t("expect.walkthrough") },
    { value: common("proof.review.title"), label: common("proof.review.copy") },
    { value: t("expect.connect"), label: t("expect.integrations") },
    { value: common("proof.soc2.title"), label: common("proof.soc2.copy") },
  ];

  return (
    <div className="v2" lang={locale}>
      <V2Header />
      <main>
        <section className="v2-book-hero is-demo">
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
                {demoPoints.map(({ title, body, icon: Icon }) => (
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
              kind="demo"
              title={t("card.title")}
              subtitle={t("card.subtitle")}
              src={DEMO_BOOKING_URL}
              iframeTitle={t("card.iframeTitle")}
              showMeta
              locale={locale}
            />
          </div>
        </section>

        <section className="v2-section">
          <div className="v2-wrap">
            <SectionHead
              eyebrow={t("expect.eyebrow")}
              title={t.rich("expect.title", { span: (chunks) => <span>{chunks}</span> })}
            />
            <div className="v2-book-trust">
              <figure className="v2-book-quote">
                <p>{t("expect.quote")}</p>
                <footer>
                  <i aria-hidden="true">NS</i>
                  <div>
                    <strong>Natasha Syed</strong>
                    <span>CEO, Skilledin Green</span>
                  </div>
                </footer>
              </figure>
              <ul className="v2-book-stats">
                {stats.map((item) => (
                  <li key={item.value}>
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <V2Footer locale={locale} />
    </div>
  );
}
