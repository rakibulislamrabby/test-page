import { ArrowUpRight, Clock } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { BookingScheduler, type BookingSchedulerStrings } from "@/components/booking/BookingScheduler";
import type { IntakeStrings } from "@/components/booking/IntakeForm";
import { OutlookBookingCalendar } from "@/components/booking/OutlookBookingCalendar";
import { routing, type Locale } from "@/i18n/routing";
import type { BookingKind } from "@/lib/booking/types";

const useGraphBooking = process.env.NEXT_PUBLIC_BOOKING_PROVIDER === "graph";

const schedulerKeys = [
  "timeZoneShort",
  "loading",
  "prevMonth",
  "nextMonth",
  "noSlotsMonth",
  "noSlotsDay",
  "booked",
  "pickDay",
  "confirm",
  "detailsTitle",
  "selectOption",
  "answerPlaceholder",
  "moreTitle",
  "stepOf",
  "next",
  "back",
  "changeTime",
  "name",
  "email",
  "phone",
  "notes",
  "optional",
  "required",
  "invalidEmail",
  "invalidPhone",
  "invalidName",
  "invalidCompany",
  "invalidJobTitle",
  "invalidField",
  "submit",
  "submitting",
  "doneTitle",
  "doneBody",
  "joinTeams",
  "loadError",
  "submitError",
  "slotTaken",
  "retry",
  "maintenance",
  "verifying",
  "captchaHint",
  "captchaFailed",
] as const satisfies readonly (keyof BookingSchedulerStrings)[];

const intakeKeys = [
  "personalTitle",
  "companyTitle",
  "requirementsTitle",
  "fullName",
  "businessEmail",
  "mobile",
  "country",
  "companyName",
  "jobTitle",
  "developers",
  "devZero",
  "dev101",
  "audience",
  "partner",
  "endUser",
  "products",
  "productApplication",
  "productCloud",
  "productPlatform",
  "expectations",
  "expectationsPlaceholder",
  "countrySearch",
  "countrySearchEmpty",
  "businessEmailError",
  "thanksTitle",
  "thanks",
] as const satisfies readonly (keyof IntakeStrings)[];

interface V2BookingCardProps {
  id?: string;
  kind: BookingKind;
  title: string;
  subtitle: string;
  src: string;
  iframeTitle: string;
  showMeta?: boolean;
  locale?: Locale;
}

export async function V2BookingCard({
  id,
  kind,
  title,
  subtitle,
  src,
  iframeTitle,
  showMeta = false,
  locale = routing.defaultLocale,
}: V2BookingCardProps) {
  const t = await getTranslations({ locale, namespace: "Booking" });
  const common = await getTranslations({ locale, namespace: "Common" });
  const scheduler = await getTranslations({ locale, namespace: "Booking.scheduler" });
  const intake = await getTranslations({ locale, namespace: "Booking.intake" });
  // `raw` keeps `{when}` / `{email}` placeholders for the client to fill in.
  const schedulerStrings = {} as BookingSchedulerStrings;
  for (const key of schedulerKeys) schedulerStrings[key] = scheduler.raw(key) as string;
  const intakeStrings = {} as IntakeStrings;
  for (const key of intakeKeys) intakeStrings[key] = intake.raw(key) as string;

  return (
    <aside id={id} className={`v2-book-card${useGraphBooking ? " is-scheduler" : ""}`} aria-label={title}>
      <div className="v2-book-card__head">
        <h2>{title}</h2>
        {showMeta ? (
          <div className="v2-book-card__chips">
            <span>
              <Clock size={13} strokeWidth={1.75} aria-hidden="true" />
              {common("proof.demo.title")}
            </span>
          </div>
        ) : null}
      </div>
      <p className="v2-book-card__sub">{subtitle}</p>

      {useGraphBooking ? (
        <>
          <BookingScheduler
            kind={kind}
            layout={kind === "demo" ? "split" : "stacked"}
            locale={locale}
            strings={schedulerStrings}
            intake={intakeStrings}
          />
          <p className="v2-book-card__foot is-centered">{t("card.foot")}</p>
        </>
      ) : (
        <>
          <div className="v2-book-card__frame">
            <OutlookBookingCalendar src={src} title={iframeTitle} loadingLabel={t("card.loading")} />
          </div>

          <p className="v2-book-card__foot">
            <span>{t("card.foot")}</span>
            <a href={src} target="_blank" rel="noopener noreferrer">
              {t("card.openNewTab")}
              <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </p>
        </>
      )}
    </aside>
  );
}
