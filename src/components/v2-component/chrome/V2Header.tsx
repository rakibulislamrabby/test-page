"use client";

import { Link } from "@/i18n/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLocale, useMessages, useTranslations } from "next-intl";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Menu,
  Network,
  Sparkles,
  X,
} from "lucide-react";
import {
  navMegaMenus,
  type NavMegaMenu,
  type NavMegaSectionId,
} from "@/content/nav-menu";
import { siteAnnouncement } from "@/content/announcement";
import { localeHomePath } from "@/i18n/routing";
import { demoPath } from "@/lib/site";
import { LocaleSwitcher, LocaleSwitcherList } from "./LocaleSwitcher";

const simpleLinks = [
  { href: "/company", key: "team" },
  { href: "/blog", key: "blog" },
] as const;

/** Translation key for an English menu string; lookups fall back to the English text. */
function navKey(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function useNavMenus(): NavMegaMenu[] {
  const labels: Record<string, string> = useMessages().Header.nav;

  return useMemo(() => {
    const tr = (text: string) => labels[navKey(text)] ?? text;
    return navMegaMenus.map((menu) => ({
      ...menu,
      label: tr(menu.label),
      featured: {
        ...menu.featured,
        title: tr(menu.featured.title),
        subtitle: tr(menu.featured.subtitle),
        cta: tr(menu.featured.cta),
      },
      sections: menu.sections.map((section) => ({
        ...section,
        label: tr(section.label),
        subtitle: tr(section.subtitle),
        columns: section.columns.map((column) => ({
          ...column,
          title: tr(column.title),
          subtitle: column.subtitle ? tr(column.subtitle) : undefined,
          items: column.items.map((item) => ({ ...item, label: tr(item.label) })),
        })),
      })),
      footer: {
        ...menu.footer,
        text: tr(menu.footer.text),
        cta: tr(menu.footer.cta),
      },
    }));
  }, [labels]);
}

export function V2Header() {
  const t = useTranslations("Header");
  const locale = useLocale();
  const menus = useNavMenus();
  const [stuck, setStuck] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const closeTimer = useRef<number>(0);

  const openMega = (id: string) => {
    window.clearTimeout(closeTimer.current);
    setOpenMenu(id);
  };
  const scheduleCloseMega = () => {
    window.clearTimeout(closeTimer.current);
    // Long enough to cross the seam between the trigger and the panel.
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 220);
  };

  useEffect(() => {
    let ticking = false;
    const scrollY = () =>
      window.scrollY ||
      document.documentElement.scrollTop ||
      document.body.scrollTop ||
      0;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setStuck(scrollY() > 64);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("scroll", onScroll);
      window.clearTimeout(closeTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!mobile) {
      document.body.classList.remove("v2-menu-open");
      document.body.style.overflow = "";
      return;
    }
    setOpenMenu(null);
    document.body.classList.add("v2-menu-open");
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobile(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("v2-menu-open");
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobile]);

  const activeMega = menus.find((menu) => menu.id === openMenu);

  return (
    <div
      className={`v2-chrome${stuck ? " is-stuck" : ""}${mobile ? " is-open" : ""}${
        activeMega ? " is-mega" : ""
      }`}
    >
      <div className="v2-announce">
        <div className="v2-announce__inner">
          <span className="v2-announce__pill">
            <i />
            {siteAnnouncement.label}
          </span>
          <p>{t("announcement.message")}</p>
          <span className="v2-announce__meta">
            <CalendarIcon />
            {siteAnnouncement.meta}
          </span>
          <Link href={siteAnnouncement.cta.href}>
            {t("announcement.cta")}
            <Arrow />
          </Link>
        </div>
      </div>

      <header className="v2-nav">
        <div className="v2-nav__bar">
          <Link
            href={localeHomePath(locale)}
            className="v2-logo v2-logo--outside"
            aria-label={t("home")}
            aria-hidden={stuck}
            tabIndex={stuck ? -1 : undefined}
          >
            <img src="/images/Axiler-Logo-use-light.png" alt="" width={1491} height={533} />
          </Link>

          <nav className="v2-nav__menu" aria-label="Primary">
            <div className="v2-nav__links">
              {menus.map((menu) => (
                <div
                  key={menu.id}
                  className={`v2-nav__drop${openMenu === menu.id ? " is-open" : ""}`}
                  onMouseEnter={() => openMega(menu.id)}
                  onMouseLeave={scheduleCloseMega}
                >
                  <button
                    type="button"
                    aria-expanded={openMenu === menu.id}
                    aria-haspopup="true"
                    onClick={() =>
                      setOpenMenu(openMenu === menu.id ? null : menu.id)
                    }
                  >
                    {menu.label}
                    <ChevronDown size={14} />
                  </button>
                </div>
              ))}
              {simpleLinks.map((link) => (
                <Link key={link.href} href={link.href} className="v2-nav__link">
                  {t(link.key)}
                </Link>
              ))}
            </div>

            <div className="v2-nav__actions v2-nav__actions--in-pill">
              <Link href={demoPath} className="v2-btn v2-btn-light">
                {t("bookCall")}
                <Arrow />
              </Link>
            </div>
          </nav>

          <div
            className="v2-nav__actions v2-nav__actions--outside"
            aria-hidden={stuck}
          >
            <LocaleSwitcher tabIndex={stuck ? -1 : undefined} />
            <Link
              href={demoPath}
              className="v2-btn v2-btn-light"
              tabIndex={stuck ? -1 : undefined}
            >
              {t("bookCall")}
              <Arrow />
            </Link>
          </div>

          <button
            type="button"
            className="v2-nav__burger"
            aria-label={mobile ? t("closeMenu") : t("openMenu")}
            aria-expanded={mobile}
            onClick={() => setMobile((open) => !open)}
          >
            {mobile ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {activeMega ? (
          <>
            {/* Fills the space under the trigger so moving into the panel
                does not count as leaving the menu. */}
            <div
              className="v2-mega-bridge"
              aria-hidden="true"
              onMouseEnter={() => openMega(activeMega.id)}
              onMouseLeave={scheduleCloseMega}
            />
            <button
              type="button"
              className="v2-mega-scrim"
              aria-label={t("closeMenu")}
              onClick={() => setOpenMenu(null)}
            />
            <div
              onMouseEnter={() => openMega(activeMega.id)}
              onMouseLeave={scheduleCloseMega}
            >
              <MegaPanel
                key={activeMega.id}
                menu={activeMega}
                onNavigate={() => setOpenMenu(null)}
              />
            </div>
          </>
        ) : null}
      </header>
      {mobile ? <MobileNav menus={menus} onClose={() => setMobile(false)} /> : null}
    </div>
  );
}

function MobileNav({ menus, onClose }: { menus: NavMegaMenu[]; onClose: () => void }) {
  const t = useTranslations("Header");
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="v2-nav__mobile" id="v2-mobile-menu">
      <nav className="v2-nav__mobile-scroll" aria-label="Mobile">
        {menus.map((menu) => {
          const open = expanded === menu.id;
          return (
            <div key={menu.id} className="v2-nav__group">
              <button
                type="button"
                className={`v2-nav__acc${open ? " is-open" : ""}`}
                aria-expanded={open}
                onClick={() => setExpanded(open ? null : menu.id)}
              >
                {menu.label}
                <ChevronDown size={18} />
              </button>
              {open ? (
                <div className="v2-nav__sub">
                  <Link href={menu.featured.href} onClick={onClose}>
                    {menu.featured.cta}
                  </Link>
                  {menu.sections.map((section) => (
                    <div key={section.id}>
                      {menu.id === "products" ? (
                        <Link href={section.href} className="v2-nav__section" onClick={onClose}>
                          <span>
                            <strong>{section.label}</strong>
                            <small>{section.subtitle}</small>
                          </span>
                          <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                        </Link>
                      ) : (
                        <p>{section.label}</p>
                      )}
                      {section.columns.map((column) => (
                        <div key={column.title}>
                          {column.href ? (
                            <Link href={column.href} className="is-head" onClick={onClose}>
                              {column.title}
                            </Link>
                          ) : (
                            <span className="is-head">{column.title}</span>
                          )}
                          {column.items.map((item) =>
                            item.download ? (
                              <a
                                key={item.label}
                                href={item.href}
                                download={typeof item.download === "string" ? item.download : true}
                                onClick={onClose}
                              >
                                {item.label}
                              </a>
                            ) : (
                              <Link key={item.label} href={item.href} onClick={onClose}>
                                {item.label}
                              </Link>
                            ),
                          )}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          );
        })}
        {simpleLinks.map((link) => (
          <Link key={link.href} href={link.href} className="v2-nav__plain" onClick={onClose}>
            {t(link.key)}
          </Link>
        ))}
      </nav>
      <div className="v2-nav__mobile-foot">
        <LocaleSwitcherList onNavigate={onClose} />
        <Link href={demoPath} className="v2-btn v2-btn-light" onClick={onClose}>
          {t("bookCall")}
          <Arrow />
        </Link>
      </div>
    </div>
  );
}

function MegaPanel({ menu, onNavigate }: { menu: NavMegaMenu; onNavigate: () => void }) {
  const t = useTranslations("Header");
  const isProducts = menu.id === "products";
  const [sectionId, setSectionId] = useState<NavMegaSectionId>("athena");
  const active =
    menu.sections.find((section) => section.id === sectionId) ?? menu.sections[0];

  return (
    <div className="v2-mega" role="menu" aria-label={t("menuAria", { label: menu.label })}>
      <aside className="v2-mega__rail">
        <p className="v2-mega__rail-label">{menu.label}</p>
        <div
          className={`v2-mega__tabs${isProducts ? " is-links" : ""}`}
          {...(isProducts
            ? {}
            : { role: "tablist" as const, "aria-label": t("sectionsAria", { label: menu.label }) })}
        >
          {menu.sections.map((section) => {
            const selected = !isProducts && section.id === active.id;
            const Icon = section.id === "athena" ? Sparkles : Network;
            const body = (
              <>
                <span className="v2-mega__tab-icon" aria-hidden="true">
                  <Icon size={16} strokeWidth={1.75} />
                </span>
                <span>
                  <strong>{section.label}</strong>
                  <small>{section.subtitle}</small>
                </span>
                {isProducts ? (
                  <ArrowUpRight size={15} strokeWidth={1.85} aria-hidden="true" />
                ) : selected ? (
                  <ChevronRight size={15} aria-hidden="true" />
                ) : null}
              </>
            );

            if (isProducts) {
              return (
                <Link
                  key={section.id}
                  href={section.href}
                  className="v2-mega__tab"
                  onClick={onNavigate}
                >
                  {body}
                </Link>
              );
            }

            return (
              <button
                key={section.id}
                type="button"
                role="tab"
                aria-selected={selected}
                className={`v2-mega__tab${selected ? " is-on" : ""}`}
                onClick={() => setSectionId(section.id)}
              >
                {body}
              </button>
            );
          })}
        </div>
        <Link href={menu.featured.href} className="v2-mega__featured" onClick={onNavigate}>
          <span>{t("featured")}</span>
          <strong>{menu.featured.title}</strong>
          <em>{menu.featured.subtitle}</em>
          <b>
            {menu.featured.cta}
            <Arrow />
          </b>
        </Link>
      </aside>

      <div className="v2-mega__main">
        <div className="v2-mega__head">
          {isProducts ? (
            <div
              className="v2-mega__switch"
              role="tablist"
              aria-label={t("sectionsAria", { label: menu.label })}
            >
              {menu.sections.map((section) => {
                const on = section.id === active.id;
                return (
                  <button
                    key={section.id}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    className={`v2-mega__switch-btn${on ? " is-on" : ""}`}
                    onClick={() => setSectionId(section.id)}
                  >
                    {section.id === "athena" ? t("switchAthena") : t("switchResolve")}
                  </button>
                );
              })}
            </div>
          ) : (
            <p>
              <strong>{active.label}</strong>
              <span>{active.subtitle}</span>
            </p>
          )}
          {isProducts ? <span className="v2-mega__head-sub">{active.subtitle}</span> : null}
          <Link href={active.href} onClick={onNavigate}>
            {isProducts ? t("overview") : t("viewAll")}
            <Arrow />
          </Link>
        </div>

        <div className={`v2-mega__grid is-${active.id}`}>
          {active.columns.map((column) => {
            const TitleIcon = column.titleIcon;
            return (
              <div key={column.title} className="v2-mega__col">
                {column.href ? (
                  <Link href={column.href} className="v2-mega__col-title" onClick={onNavigate}>
                    {TitleIcon ? <TitleIcon size={13} strokeWidth={1.85} /> : null}
                    <span>{column.title}</span>
                    <ArrowUpRight size={13} strokeWidth={1.85} className="v2-mega__ext" aria-hidden="true" />
                  </Link>
                ) : (
                  <span className="v2-mega__col-title">
                    {TitleIcon ? <TitleIcon size={13} strokeWidth={1.85} /> : null}
                    <span>{column.title}</span>
                  </span>
                )}
                {column.subtitle ? <small>{column.subtitle}</small> : null}
                <ul>
                  {column.items.map((item) => {
                    const Icon = item.icon;
                    const body = (
                      <>
                        <span className="v2-mega__ic" aria-hidden="true">
                          <Icon size={14} strokeWidth={1.75} />
                        </span>
                        <span>
                          {item.label}
                          {item.download ? <i>PDF</i> : null}
                          {item.badge ? <i>{item.badge}</i> : null}
                        </span>
                      </>
                    );
                    return (
                      <li key={item.label}>
                        {item.download ? (
                          <a
                            href={item.href}
                            download={typeof item.download === "string" ? item.download : true}
                            onClick={onNavigate}
                          >
                            {body}
                          </a>
                        ) : (
                          <Link href={item.href} onClick={onNavigate}>
                            {body}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="v2-mega__foot">
          <p>{menu.footer.text}</p>
          <Link href={menu.footer.href} onClick={onNavigate}>
            {menu.footer.cta}
            <Arrow />
          </Link>
        </div>
      </div>
    </div>
  );
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path
        d="M3 7h8M8 3.5 11.5 7 8 10.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true">
      <rect
        x="1.6"
        y="2.2"
        width="9.8"
        height="9.2"
        rx="1.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M1.6 5.2h9.8M4.2 1.2v2M8.8 1.2v2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
