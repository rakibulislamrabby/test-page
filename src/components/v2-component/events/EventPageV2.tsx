import { ClientEffects } from "@/components/ClientEffects";
import { EventDetailPage } from "@/components/events/EventDetailPage";
import { V2Footer } from "@/components/v2-component/chrome/V2Footer";
import { V2Header } from "@/components/v2-component/chrome/V2Header";
import type { EventPageContent } from "@/content/events";
import "../home/home.css";
import "@/components/events/EventDetailPage.css";
import "./event-page-v2.css";
import { routing, type Locale } from "@/i18n/routing";
import { GovWareRecapPage } from "./GovWareRecapPage";

export function EventPageV2({
  content,
  locale = routing.defaultLocale,
}: {
  content: EventPageContent;
  locale?: Locale;
}) {
  if (content.recap) return <GovWareRecapPage recap={content.recap} locale={locale} />;

  return (
    <div className="v2" lang={locale}>
      <V2Header />
      <main className="v2-ev">
        <EventDetailPage content={content} locale={locale} />
      </main>
      <V2Footer locale={locale} />
      <ClientEffects />
    </div>
  );
}
