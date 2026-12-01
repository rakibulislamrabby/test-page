import Image from "next/image";
import {
  OutlookBookingCalendar,
  PARTNER_BOOKING_URL,
} from "@/components/booking/OutlookBookingCalendar";
import { LucideIcon } from "@/components/LucideIcon";
import { listedPartners } from "@/content/partners-data";
import "./PartnerPageContent.css";

const benefits = [
  {
    title: "AppSec portfolio",
    body: "Deliver Athena and Resolve without building your own platform.",
  },
  {
    title: "Enablement",
    body: "Training, demos, and technical support for your team.",
  },
  {
    title: "Go-to-market",
    body: "Co-marketing, leads, and sales collateral.",
  },
  {
    title: "Delivery support",
    body: "Rollouts, integrations, and customer success.",
  },
];

export function PartnerPageContent() {
  return (
    <div className="page partner-page">
      <div className="contact-grid partner-page__grid">
        <div className="partner-page__main">
          <div className="contact-tag">Partner Program</div>
          <h1>
            Partner <span>with Axiler</span>
          </h1>
          <p className="contact-para partner-page__intro">
            Deliver the Athena AppSec Suite and Axiler Resolve. Help customers unify
            agentic modules into one ranked remediation queue.
          </p>

          <div className="partner-page__types">
            <div className="partner-page__type">
              <LucideIcon name="handshake" size={16} />
              <div>
                <strong>Channel partners</strong>
                <span>Co-sell Athena modules and Resolve.</span>
              </div>
            </div>
            <div className="partner-page__type">
              <LucideIcon name="layers" size={16} />
              <div>
                <strong>Technology partners</strong>
                <span>Integrate scanners and DevOps tooling with Resolve.</span>
              </div>
            </div>
          </div>

          <div className="partner-listed">
            <div className="partner-listed__title">Our partners</div>
            <ul className="partner-listed__grid">
              {listedPartners.map((partner) => (
                <li key={partner.url}>
                  <a
                    href={partner.url}
                    className="partner-listed__card"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div className="partner-listed__logo-wrap">
                      <Image
                        src={partner.logo}
                        alt={`${partner.name} logo`}
                        width={partner.logoWidth}
                        height={partner.logoHeight}
                        className="partner-listed__logo"
                      />
                    </div>
                    <div className="partner-listed__meta">
                      <span className="partner-listed__name">{partner.name}</span>
                      <span className="partner-listed__url">
                        {partner.url.replace("https://", "")}
                      </span>
                      <p className="partner-listed__desc">{partner.description}</p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="trust-box partner-page__benefits">
            <div className="trust-title">Partnership benefits</div>
            <div className="partner-page__benefits-grid">
              {benefits.map((item) => (
                <div key={item.title} className="partner-page__benefit">
                  <div className="partner-page__benefit-title">{item.title}</div>
                  <p className="partner-page__benefit-body">{item.body}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="partner-page__email">
            Questions?{" "}
            <a href="mailto:sales@axiler.com">sales@axiler.com</a>
          </p>
        </div>

        <div className="form-wrap partner-booking-wrap partner-page__booking">
          <h2 className="form-title">Book a partnership call</h2>
          <p className="form-sub">Reseller, technology, or delivery partnerships.</p>
          <OutlookBookingCalendar
            src={PARTNER_BOOKING_URL}
            title="Partnership Meeting"
          />
          <p className="form-note">
            <a href="/privacy-policy">Privacy Policy</a>
          </p>
        </div>
      </div>
    </div>
  );
}
