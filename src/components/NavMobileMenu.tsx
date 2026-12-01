"use client";

import Link from "next/link";
import { BookDemoCta } from "@/components/BookDemoCta";
import { demoPath } from "@/lib/site";
import { useEffect, useState } from "react";
import { createIcons, icons } from "lucide";
import { LucideIcon } from "./LucideIcon";
import { navMegaMenus } from "@/content/nav-menu";

type ActiveLink = "feature" | "products" | "solutions" | "pricing" | "about" | "teams" | "blog" | null;

interface NavMobileMenuProps {
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  activeLink?: ActiveLink | string | null;
  productsActive?: boolean;
  solutionsActive?: boolean;
}

export function NavMobileMenu({
  open,
  onToggle,
  onClose,
  activeLink = null,
  productsActive = false,
  solutionsActive = false,
}: NavMobileMenuProps) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!open) return;
    createIcons({ icons });
  }, [open, expanded]);

  useEffect(() => {
    if (!open) {
      setExpanded(null);
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const linkClass = (key: ActiveLink) =>
    `nav-mobile-link${activeLink === key ? " active" : ""}`;

  const toggleSection = (id: string) => {
    setExpanded((current) => (current === id ? null : id));
  };

  return (
    <>
      <button
        type="button"
        className={`nav-mobile-toggle${open ? " nav-mobile-toggle--open" : ""}`}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="nav-mobile-drawer"
        onClick={onToggle}
      >
        {open ? (
          <svg
            width={22}
            height={22}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.25}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        ) : (
          <LucideIcon name="menu" size={22} />
        )}
      </button>

      <div
        className={`nav-mobile-backdrop${open ? " is-open" : ""}`}
        aria-hidden={!open}
        onClick={onClose}
      />

      <div
        id="nav-mobile-drawer"
        className={`nav-mobile-drawer${open ? " is-open" : ""}`}
        aria-hidden={!open}
      >
        <div className="nav-mobile-drawer__inner">
          <nav className="nav-mobile-nav" aria-label="Mobile navigation">
            {navMegaMenus.map((menu) => {
              const menuActive =
                menu.id === "products"
                  ? productsActive
                  : menu.id === "solutions"
                    ? solutionsActive
                    : false;

              return (
              <div key={menu.id} className="nav-mobile-group">
                <button
                  type="button"
                  className={`nav-mobile-accordion${expanded === menu.id ? " is-open" : ""}${menuActive ? " active" : ""}`}
                  aria-expanded={expanded === menu.id}
                  onClick={() => toggleSection(menu.id)}
                >
                  <span>{menu.label}</span>
                  <LucideIcon name="chevron-down" size={18} />
                </button>
                <div
                  className={`nav-mobile-submenu${expanded === menu.id ? " is-open" : ""}`}
                >
                  <Link
                    href={menu.featured.href}
                    className="nav-mobile-sublink nav-mobile-sublink--featured"
                    onClick={onClose}
                  >
                    {menu.featured.cta}
                  </Link>
                  <div className="nav-mobile-section-tabs">
                    {menu.sections.map((section) => (
                      <button
                        key={section.id}
                        type="button"
                        className={`nav-mobile-section-tab${
                          (activeSection[menu.id] ?? "athena") === section.id
                            ? " is-active"
                            : ""
                        }`}
                        onClick={() =>
                          setActiveSection((current) => ({
                            ...current,
                            [menu.id]: section.id,
                          }))
                        }
                      >
                        {section.label}
                      </button>
                    ))}
                  </div>
                  {(menu.sections.find(
                    (section) => section.id === (activeSection[menu.id] ?? "athena"),
                  ) ?? menu.sections[0]).columns.map((column) => (
                    <div key={column.title} className="nav-mobile-submenu__col">
                      {column.href ? (
                        <Link
                          href={column.href}
                          className="nav-mobile-sublink nav-mobile-sublink--heading"
                          onClick={onClose}
                        >
                          {column.title}
                        </Link>
                      ) : (
                        <span className="nav-mobile-sublink nav-mobile-sublink--heading">
                          {column.title}
                        </span>
                      )}
                      {column.items.map((item) =>
                        item.download ? (
                          <a
                            key={item.label}
                            href={item.href}
                            className="nav-mobile-sublink"
                            download={
                              typeof item.download === "string"
                                ? item.download
                                : true
                            }
                            onClick={onClose}
                          >
                            {item.label}
                          </a>
                        ) : (
                          <Link
                            key={item.label}
                            href={item.href}
                            className="nav-mobile-sublink"
                            onClick={onClose}
                          >
                            {item.label}
                          </Link>
                        ),
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
            })}

            <Link href="/company" className={linkClass("teams")} aria-current={activeLink === "teams" ? "page" : undefined} onClick={onClose}>
              Team
            </Link>
            <Link href="/blog" className={linkClass("blog")} onClick={onClose}>
              Blog
            </Link>
          </nav>

          <div className="nav-mobile-actions">
            <Link href={demoPath} className="btn btn-outline btn-nav-outline" onClick={onClose}>
              Apply as a Partner
            </Link>
            <BookDemoCta variant="navy-compact" onClick={onClose} />
          </div>
        </div>
      </div>
    </>
  );
}
