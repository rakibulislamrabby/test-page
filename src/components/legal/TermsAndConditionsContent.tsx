import NextLink from "next/link";
import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/site";
import "./legal-page.css";
import { routing, type Locale } from "@/i18n/routing";

const LAST_UPDATED = "June 19, 2026";

const SECTIONS = [
  { id: "acceptance", key: "acceptance" },
  { id: "service-description", key: "serviceDescription" },
  { id: "accounts", key: "accounts" },
  { id: "subscriptions", key: "subscriptions" },
  { id: "intellectual-property", key: "intellectualProperty" },
  { id: "data-protection", key: "dataProtection" },
  { id: "security-compliance", key: "securityCompliance" },
  { id: "limitation-of-liability", key: "limitationOfLiability" },
  { id: "termination", key: "termination" },
  { id: "governing-law", key: "governingLaw" },
  { id: "contact", key: "contact" },
] as const;

const MODULES = ["waf", "sast", "dast", "api", "cloud"] as const;
const FRAMEWORKS = ["soc2", "iso27001", "gdpr"] as const;

type ListKey =
  | "accounts.agree"
  | "accounts.mayNot"
  | "subscriptions.paid"
  | "subscriptions.lifetime"
  | "dataProtection.commitments"
  | "limitationOfLiability.limits"
  | "limitationOfLiability.exclusions";

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id}>
      <h2 className="legal-page__section-title">{title}</h2>
      <div className="legal-page__section-body">{children}</div>
    </section>
  );
}

export const TERMS_LAST_UPDATED = LAST_UPDATED;

export async function TermsAndConditionsContent({
  locale = routing.defaultLocale,
}: {
  locale?: Locale;
}) {
  const t = await getTranslations({ locale, namespace: "Terms" });
  const strong = (chunks: ReactNode) => <strong>{chunks}</strong>;
  const privacy = (chunks: ReactNode) => <Link href="/privacy-policy">{chunks}</Link>;
  const list = (key: ListKey) => t.raw(key) as string[];

  return (
    <div className="legal-page">
      <div className="legal-page__inner">
        <header className="legal-page__header">
          <p className="legal-page__intro">
            {t("intro", { legalName: siteConfig.legalName })}
          </p>
          <div className="legal-page__highlight">{t.rich("summary", { strong, privacy })}</div>
        </header>

        <div className="legal-page__layout">
          <article className="legal-page__article">
            <div className="legal-page__sections">
              <Section id="acceptance" title={t("sections.acceptance")}>
                <p>{t("acceptance.p1")}</p>
                <p>{t("acceptance.p2")}</p>
                <p>{t("acceptance.p3")}</p>
                <p>{t("acceptance.p4")}</p>
              </Section>

              <Section id="service-description" title={t("sections.serviceDescription")}>
                <p>{t("serviceDescription.intro")}</p>
                <p>{t.rich("serviceDescription.athena", { strong })}</p>
                <ul>
                  {/* MCP: restore when SHOW_MCP_SECURITY is true — "API and MCP Security" */}
                  {MODULES.map((key) => (
                    <li key={key}>
                      <strong>{t(`serviceDescription.modules.${key}.label`)}</strong>{" "}
                      {t(`serviceDescription.modules.${key}.text`)}
                    </li>
                  ))}
                </ul>
                <p>{t.rich("serviceDescription.resolve", { strong })}</p>
                <p>{t("serviceDescription.changes")}</p>
              </Section>

              <Section id="accounts" title={t("sections.accounts")}>
                <p>{t("accounts.agreeIntro")}</p>
                <ul>
                  {list("accounts.agree").map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p>{t("accounts.mayNotIntro")}</p>
                <ul>
                  {list("accounts.mayNot").map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p>{t("accounts.responsibility")}</p>
              </Section>

              <Section id="subscriptions" title={t("sections.subscriptions")}>
                <p>
                  <strong>{t("subscriptions.paidTitle")}</strong>
                </p>
                <ul>
                  {list("subscriptions.paid").map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p>
                  <strong>{t("subscriptions.lifetimeTitle")}</strong>
                </p>
                <p>{t("subscriptions.lifetimeIntro")}</p>
                <ul>
                  {list("subscriptions.lifetime").map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Section>

              <Section id="intellectual-property" title={t("sections.intellectualProperty")}>
                <p>{t("intellectualProperty.p1")}</p>
                <p>{t("intellectualProperty.p2")}</p>
                <p>{t("intellectualProperty.p3")}</p>
                <p>{t("intellectualProperty.p4")}</p>
              </Section>

              <Section id="data-protection" title={t("sections.dataProtection")}>
                <p>{t.rich("dataProtection.privacyPolicy", { privacy })}</p>
                <p>{t("dataProtection.commitmentsIntro")}</p>
                <ul>
                  {list("dataProtection.commitments").map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p>{t("dataProtection.dpa")}</p>
              </Section>

              <Section id="security-compliance" title={t("sections.securityCompliance")}>
                <p>{t("securityCompliance.program")}</p>
                <p>{t("securityCompliance.frameworksIntro")}</p>
                <ul>
                  {FRAMEWORKS.map((key) => (
                    <li key={key}>
                      <strong>{t(`securityCompliance.frameworks.${key}.label`)}</strong>{" "}
                      {t(`securityCompliance.frameworks.${key}.text`)}
                    </li>
                  ))}
                </ul>
                <p>{t("securityCompliance.responsibility")}</p>
                <p>{t("securityCompliance.risk")}</p>
              </Section>

              <Section id="limitation-of-liability" title={t("sections.limitationOfLiability")}>
                <p>{t("limitationOfLiability.intro")}</p>
                <ul>
                  {list("limitationOfLiability.limits").map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p>{t("limitationOfLiability.exclusionsIntro")}</p>
                <ul>
                  {list("limitationOfLiability.exclusions").map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p>{t("limitationOfLiability.jurisdictions")}</p>
              </Section>

              <Section id="termination" title={t("sections.termination")}>
                <p>{t("termination.p1")}</p>
                <p>{t("termination.p2")}</p>
                <p>{t("termination.p3")}</p>
              </Section>

              <Section id="governing-law" title={t("sections.governingLaw")}>
                <p>{t("governingLaw.p1")}</p>
                <p>{t("governingLaw.p2")}</p>
              </Section>

              <Section id="contact" title={t("sections.contact")}>
                <div className="legal-page__contact-box">
                  <p className="legal-page__contact-box-title">{t("contact.title")}</p>
                  <p>
                    {t.rich("contact.email", {
                      email: siteConfig.email,
                      link: (chunks) => (
                        <NextLink href={`mailto:${siteConfig.email}`}>{chunks}</NextLink>
                      ),
                    })}
                  </p>
                  <p style={{ marginTop: 8 }}>
                    {t.rich("contact.website", {
                      website: siteConfig.url.replace("https://", ""),
                      link: (chunks) => <NextLink href={siteConfig.url}>{chunks}</NextLink>,
                    })}
                  </p>
                </div>
              </Section>
            </div>
          </article>

          <aside className="legal-page__aside" aria-label={t("toc.title")}>
            <div className="legal-page__toc">
              <p className="legal-page__toc-title">{t("toc.title")}</p>
              <nav className="legal-page__toc-nav">
                {SECTIONS.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="legal-page__toc-link"
                  >
                    {t(`sections.${section.key}`)}
                  </a>
                ))}
              </nav>
              <div className="legal-page__toc-footer">
                <p className="legal-page__toc-label">{t("toc.needHelp")}</p>
                <NextLink href={`mailto:${siteConfig.email}`} className="legal-page__toc-email">
                  {siteConfig.email}
                </NextLink>
                <p style={{ marginTop: 16 }}>
                  <Link href="/privacy-policy" className="legal-page__toc-link-inline">
                    {t("toc.privacyPolicy")}
                  </Link>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
