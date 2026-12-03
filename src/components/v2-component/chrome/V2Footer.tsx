import { Link } from "@/i18n/navigation";
import { Mail } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { BookDemoCta } from "@/components/BookDemoCta";
import { offices } from "@/content/about-data";
import { localeHomePath, routing, type Locale } from "@/i18n/routing";
import { siteConfig, athenaProductPath, demoPath } from "@/lib/site";

const hq = offices[0];

const columns = [
  {
    key: "product",
    links: [
      { key: "features", href: "/feature" },
      { key: "products", href: "/products/agentic-waf" },
      { key: "solutions", href: "/solutions" },
      { key: "integrations", href: "/feature" },
      { key: "bookDemo", href: demoPath },
    ],
  },
  {
    key: "company",
    links: [
      { key: "about", href: "/company" },
      { key: "press", href: "/company/press-kit" },
      { key: "blog", href: "/blog" },
      { key: "partners", href: demoPath },
      { key: "contact", href: demoPath },
    ],
  },
  {
    key: "resources",
    links: [
      { key: "blog", href: "/blog" },
      { key: "reports", href: "/reports" },
      { key: "howItWorks", href: athenaProductPath },
      { key: "govware", href: "/events/govware-2026" },
    ],
  },
  {
    key: "legal",
    links: [
      { key: "privacy", href: "/privacy-policy" },
      { key: "terms", href: "/terms-condition" },
    ],
  },
] as const;

const badges = [
  {
    name: "SOC 2 Type II",
    src: "/assets/logos/soc2-logo.svg",
  },
  {
    name: "ISO 27001",
    src: "/assets/logos/iso-logo.svg",
  },
  {
    name: "GDPR",
    src: "/assets/logos/gdpr-logo.svg",
  },
] as const;

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/axiler",
    icon: "/assets/logos/linkedin-logo.svg",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61570381045035",
    icon: "/assets/logos/facebook-logo.svg",
  },
] as const;

export async function V2Footer({ locale = routing.defaultLocale }: { locale?: Locale }) {
  const t = await getTranslations({ locale, namespace: "Footer" });
  const [street, city] = hq.address.split(", Singapore ");

  return (
    <footer className="v2-footer">
      <div className="v2-footer__mark" aria-hidden="true">
        <img src="/images/Axiler-Logo-use-light.png" alt="" />
      </div>
      <div className="v2-footer__shade" aria-hidden="true" />
      <div className="v2-wrap v2-footer__grid">
        <div className="v2-footer__brand">
          <Link href={localeHomePath(locale)} className="v2-logo" aria-label={t("home")}>
            <img src="/images/Axiler-Logo-use-light.png" alt="" width={145} height={40} />
          </Link>
          <p>{t("tagline")}</p>
          <a className="v2-footer__mail" href={`mailto:${siteConfig.email}`}>
            <Mail size={15} strokeWidth={1.75} />
            {siteConfig.email}
          </a>
          <BookDemoCta variant="footer-pill" label={t("bookDemo")} showIcon />
        </div>
        {columns.map((column) => {
          const title = t(`columns.${column.key}.title`);
          return (
            <nav key={column.key} className="v2-footer__col" aria-label={title}>
              <h2>{title}</h2>
              {column.links.map((link) => {
                const label = t(`columns.${column.key}.${link.key}` as Parameters<typeof t>[0]);
                return link.href.startsWith("mailto:") ? (
                  <a key={link.key} href={link.href}>
                    {label}
                  </a>
                ) : (
                  <Link key={link.key} href={link.href}>
                    {label}
                  </Link>
                );
              })}
            </nav>
          );
        })}
      </div>
      <div className="v2-wrap v2-footer__base">
        <div className="v2-footer__meta">
          <p>{t("copyright")}</p>
          <div className="v2-footer__location">
            <span className="v2-footer__dot" aria-hidden="true" />
            <address>
              {street}
              <br />
              Singapore {city}
            </address>
          </div>
        </div>
        <ul className="v2-footer__badges">
          {badges.map((badge) => (
            <li key={badge.name}>
              <img src={badge.src} alt="" width={28} height={28} />
              <span>
                <strong>{badge.name}</strong>
                <small>{t("compliant")}</small>
              </span>
            </li>
          ))}
        </ul>
        <div className="v2-footer__social">
          {socials.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer" aria-label={link.label}>
              <img src={link.icon} alt="" width={18} height={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
