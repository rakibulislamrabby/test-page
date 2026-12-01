import NextLink from "next/link";
import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/lib/site";
import { Link } from "@/i18n/navigation";
import "./legal-page.css";
import { routing, type Locale } from "@/i18n/routing";

const LAST_UPDATED = "June 19, 2026";

const SECTIONS = [
  "scope",
  "who-we-are",
  "information-we-collect",
  "platform-data",
  "cookies",
  "legal-basis",
  "how-we-use",
  "data-sharing",
  "international-transfers",
  "data-retention",
  "security-compliance",
  "rights",
  "children",
  "changes",
  "contact",
] as const;

const LEGAL_BASIS_KEYS = ["contract", "legitimateInterest", "consent", "legalObligation"] as const;
const FRAMEWORK_KEYS = ["soc2", "iso", "gdpr"] as const;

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

function List({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export const PRIVACY_LAST_UPDATED = LAST_UPDATED;

export async function PrivacyPolicyContent({ locale = routing.defaultLocale }: { locale?: Locale }) {
  const t = await getTranslations({ locale, namespace: "Privacy" });
  const email = siteConfig.email;
  const mailto = `mailto:${email}`;
  const strong = (chunks: ReactNode) => <strong>{chunks}</strong>;
  const emailLink = (chunks: ReactNode) => <NextLink href={mailto}>{chunks}</NextLink>;
  const list = (key: Parameters<typeof t.raw>[0]) => <List items={t.raw(key) as string[]} />;

  return (
    <div className="legal-page">
      <div className="legal-page__inner">
        <header className="legal-page__header">
          <p className="legal-page__intro">{t("intro")}</p>
          <div className="legal-page__highlight">{t.rich("summary", { strong })}</div>
        </header>

        <div className="legal-page__layout">
          <article className="legal-page__article">
            <div className="legal-page__sections">
              <Section id="scope" title={t("sections.scope")}>
                <p>{t("scope.lead")}</p>
                {list("scope.items")}
                <p>
                  {t.rich("scope.alongside", {
                    link: (chunks) => <Link href="/terms-condition">{chunks}</Link>,
                  })}
                </p>
              </Section>

              <Section id="who-we-are" title={t("sections.who-we-are")}>
                <p>{t("whoWeAre.provides", { legalName: siteConfig.legalName })}</p>
                <p>{t("whoWeAre.roles")}</p>
                <p>{t.rich("whoWeAre.inquiries", { email, mail: emailLink })}</p>
              </Section>

              <Section id="information-we-collect" title={t("sections.information-we-collect")}>
                <p>
                  <strong>{t("collect.providedTitle")}</strong>
                </p>
                {list("collect.providedItems")}
                <p>
                  <strong>{t("collect.automaticTitle")}</strong>
                </p>
                {list("collect.automaticItems")}
                <p>
                  <strong>{t("collect.thirdPartyTitle")}</strong>
                </p>
                {list("collect.thirdPartyItems")}
              </Section>

              <Section id="platform-data" title={t("sections.platform-data")}>
                <p>{t("platform.intro")}</p>
                <p>
                  <strong>{t("platform.processTitle")}</strong>
                </p>
                {list("platform.processItems")}
                <p>
                  <strong>{t("platform.notCollectTitle")}</strong>
                </p>
                {list("platform.notCollectItems")}
                <p>{t("platform.control")}</p>
              </Section>

              <Section id="cookies" title={t("sections.cookies")}>
                <p>{t("cookies.lead")}</p>
                {list("cookies.items")}
                <p>{t("cookies.banner")}</p>
                <p>{t("cookies.browser")}</p>
              </Section>

              <Section id="legal-basis" title={t("sections.legal-basis")}>
                <p>{t("legalBasis.lead")}</p>
                <div className="legal-page__pill-grid">
                  {(t.raw("legalBasis.pills") as string[]).map((pill) => (
                    <div key={pill} className="legal-page__pill">
                      {pill}
                    </div>
                  ))}
                </div>
                <ul>
                  {LEGAL_BASIS_KEYS.map((key) => (
                    <li key={key}>{t.rich(`legalBasis.items.${key}`, { strong })}</li>
                  ))}
                </ul>
              </Section>

              <Section id="how-we-use" title={t("sections.how-we-use")}>
                <p>{t("howWeUse.lead")}</p>
                {list("howWeUse.items")}
                <p>{t("howWeUse.noSale")}</p>
              </Section>

              <Section id="data-sharing" title={t("sections.data-sharing")}>
                <p>{t("sharing.lead")}</p>
                {list("sharing.items")}
                <p>{t("sharing.subprocessors")}</p>
                <p>{t("sharing.noSale")}</p>
              </Section>

              <Section id="international-transfers" title={t("sections.international-transfers")}>
                <p>{t("transfers.locations")}</p>
                <p>{t("transfers.safeguards")}</p>
              </Section>

              <Section id="data-retention" title={t("sections.data-retention")}>
                <p>{t("retention.lead")}</p>
                {list("retention.items")}
                <p>{t("retention.deletion")}</p>
              </Section>

              <Section id="security-compliance" title={t("sections.security-compliance")}>
                <p>{t("security.lead")}</p>
                {list("security.items")}
                <p>{t("security.frameworksLead")}</p>
                <ul>
                  {FRAMEWORK_KEYS.map((key) => (
                    <li key={key}>{t.rich(`security.frameworks.${key}`, { strong })}</li>
                  ))}
                </ul>
                <p>{t("security.disclaimer")}</p>
              </Section>

              <Section id="rights" title={t("sections.rights")}>
                <p>{t("rights.overview")}</p>
                <p>{t("rights.complaint")}</p>
                <p>{t.rich("rights.exercise", { email, mail: emailLink })}</p>
              </Section>

              <Section id="children" title={t("sections.children")}>
                <p>{t("children.body")}</p>
              </Section>

              <Section id="changes" title={t("sections.changes")}>
                <p>{t("changes.body")}</p>
              </Section>

              <Section id="contact" title={t("sections.contact")}>
                <div className="legal-page__contact-box">
                  <p className="legal-page__contact-box-title">{t("contact.title")}</p>
                  <p>{t.rich("contact.email", { email, mail: emailLink })}</p>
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

          <aside className="legal-page__aside" aria-label={t("onThisPage")}>
            <div className="legal-page__toc">
              <p className="legal-page__toc-title">{t("onThisPage")}</p>
              <nav className="legal-page__toc-nav">
                {SECTIONS.map((id) => (
                  <a key={id} href={`#${id}`} className="legal-page__toc-link">
                    {t(`sections.${id}`)}
                  </a>
                ))}
              </nav>
              <div className="legal-page__toc-footer">
                <p className="legal-page__toc-label">{t("needHelp")}</p>
                <NextLink href={mailto} className="legal-page__toc-email">
                  {email}
                </NextLink>
                <p style={{ marginTop: 16 }}>
                  <Link href="/terms-condition" className="legal-page__toc-link-inline">
                    {t("termsLink")}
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
