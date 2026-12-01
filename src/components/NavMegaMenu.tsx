"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";
import { ChevronDown, ArrowRight, Network } from "lucide-react";
import type {
  NavMegaMenu as NavMegaMenuData,
  NavMegaSectionId,
} from "@/content/nav-menu";

interface NavMegaMenuProps {
  menu: NavMegaMenuData;
  isActive?: boolean;
  isOpen: boolean;
  onOpen: () => void;
  onToggle: () => void;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onClose: () => void;
}

export function NavMegaMenu({
  menu,
  isActive = false,
  isOpen,
  onOpen,
  onToggle,
  onHoverStart,
  onHoverEnd,
  onClose,
}: NavMegaMenuProps) {
  const [activeSection, setActiveSection] = useState<NavMegaSectionId>("athena");
  const [wasOpen, setWasOpen] = useState(isOpen);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const pointerTypeRef = useRef<string>("");
  const panelId = useId();

  // Reset on the opening edge (not on close) so the panel doesn't swap
  // content mid fade-out.
  if (isOpen !== wasOpen) {
    setWasOpen(isOpen);
    if (isOpen) setActiveSection("athena");
  }

  const active =
    menu.sections.find((section) => section.id === activeSection) ??
    menu.sections[0];

  const handleSectionChange = useCallback((sectionId: NavMegaSectionId) => {
    setActiveSection(sectionId);
  }, []);

  const handlePointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") onHoverStart();
  };

  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") onHoverEnd();
  };

  // A mouse user has already opened the menu by hovering, so clicking the
  // trigger must not toggle it shut; touch and keyboard toggle.
  const handleTriggerClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (event.detail > 0 && pointerTypeRef.current === "mouse") onOpen();
    else onToggle();
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    const next = event.relatedTarget as Node | null;
    if (isOpen && next && !rootRef.current?.contains(next)) onClose();
  };

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const focusInside = rootRef.current?.contains(document.activeElement);
      onClose();
      if (focusInside) triggerRef.current?.focus();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  return (
    <div
      ref={rootRef}
      className={`nav-dropdown${isOpen ? " open" : ""}`}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onBlur={handleBlur}
    >
      <button
        ref={triggerRef}
        type="button"
        className={`nav-link nav-dropdown-trigger${isActive ? " active" : ""}`}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-controls={panelId}
        onPointerDown={(event) => {
          pointerTypeRef.current = event.pointerType;
        }}
        onClick={handleTriggerClick}
      >
        {menu.label}
        <ChevronDown size={14} className="nav-dropdown-chevron" aria-hidden="true" />
      </button>

      <div className="nav-mega-bridge" aria-hidden="true" />

      <div
        id={panelId}
        className={`nav-mega-panel nav-mega-panel--docked${isOpen ? " nav-mega-panel--open" : ""}`}
        role="menu"
        aria-label={`${menu.label} menu`}
      >
        <div className="nav-mega-accent" aria-hidden="true" />

        <div className="nav-mega-inner">
          <div className="nav-mega-sidebar">
            <Link
              href={menu.featured.href}
              className="nav-mega-featured"
              role="menuitem"
              onClick={onClose}
            >
              <div className="nav-mega-featured-icon">
                <Network size={22} strokeWidth={1.75} />
              </div>
              <div className="nav-mega-featured-copy">
                <span className="nav-mega-featured-title">{menu.featured.title}</span>
                <span className="nav-mega-featured-sub">{menu.featured.subtitle}</span>
                <span className="nav-mega-featured-cta">
                  {menu.featured.cta}
                  <ArrowRight size={14} className="nav-mega-cta-arrow" aria-hidden="true" />
                </span>
              </div>
            </Link>

            <div className="nav-mega-tabs" role="tablist" aria-label={`${menu.label} sections`}>
              {menu.sections.map((section) => (
                <button
                  key={section.id}
                  type="button"
                  role="tab"
                  aria-selected={activeSection === section.id}
                  className={`nav-mega-tab${activeSection === section.id ? " nav-mega-tab--active" : ""}`}
                  onClick={() => handleSectionChange(section.id)}
                >
                  <span className="nav-mega-tab__label">{section.label}</span>
                  <span className="nav-mega-tab__sub">{section.subtitle}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="nav-mega-content" role="tabpanel">
            <div className="nav-mega-content__head">
              <Link
                href={active.href}
                className="nav-mega-content__title-link"
                onClick={onClose}
              >
                {active.label}
              </Link>
              <span className="nav-mega-content__sub">{active.subtitle}</span>
            </div>

            <div className={`nav-mega-columns nav-mega-columns--${active.columns.length}`}>
              {active.columns.map((column) => {
                const TitleIcon = column.titleIcon;
                return (
                  <div key={column.title} className="nav-mega-col">
                    <div className="nav-mega-col-head">
                      <div className="nav-mega-col-title-row">
                        {TitleIcon ? (
                          <span className="nav-mega-col-title-icon" aria-hidden="true">
                            <TitleIcon size={12} strokeWidth={1.75} />
                          </span>
                        ) : null}
                        {column.href ? (
                          <Link
                            href={column.href}
                            className="nav-mega-col-title-link"
                            onClick={onClose}
                          >
                            <span className="nav-mega-col-title">{column.title}</span>
                          </Link>
                        ) : (
                          <span className="nav-mega-col-title">{column.title}</span>
                        )}
                      </div>
                      {column.subtitle ? (
                        <span className="nav-mega-col-sub">{column.subtitle}</span>
                      ) : null}
                    </div>
                    <ul className="nav-mega-list">
                      {column.items.map((item) => {
                        const Icon = item.icon;
                        const linkBody = (
                          <>
                            <span className="nav-mega-link-icon">
                              <Icon size={14} strokeWidth={1.75} />
                            </span>
                            <span className="nav-mega-link-body">
                              <span className="nav-mega-link-label">{item.label}</span>
                              {item.badge ? (
                                <span className="nav-mega-badge">{item.badge}</span>
                              ) : null}
                            </span>
                          </>
                        );

                        return (
                          <li key={item.label}>
                            {item.download ? (
                              <a
                                href={item.href}
                                className="nav-mega-link"
                                role="menuitem"
                                download={
                                  typeof item.download === "string"
                                    ? item.download
                                    : true
                                }
                                onClick={onClose}
                              >
                                {linkBody}
                              </a>
                            ) : (
                              <Link
                                href={item.href}
                                className="nav-mega-link"
                                role="menuitem"
                                onClick={onClose}
                              >
                                {linkBody}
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
          </div>
        </div>

        <div className="nav-mega-footer">
          <span className="nav-mega-footer-text">
            <span className="nav-mega-footer-dot" aria-hidden="true" />
            {menu.footer.text}
          </span>
          <Link href={menu.footer.href} className="nav-mega-footer-link" onClick={onClose}>
            {menu.footer.cta}
            <ArrowRight size={14} className="nav-mega-cta-arrow" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
