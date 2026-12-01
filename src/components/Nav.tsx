"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { NavMegaMenu } from "./NavMegaMenu";
import { NavMobileMenu } from "./NavMobileMenu";
import { navMegaMenus } from "@/content/nav-menu";
import { siteAnnouncement } from "@/content/announcement";
import { AnnouncementBar } from "./AnnouncementBar";
import { BookDemoCta } from "./BookDemoCta";
import { demoPath } from "@/lib/site";
import "./Nav.css";

type ActiveLink = "feature" | "products" | "solutions" | "pricing" | "about" | "teams" | "blog" | null;

const MEGA_OPEN_DELAY = 80;
const MEGA_CLOSE_DELAY = 200;

interface NavProps {
  activeLink?: ActiveLink | string | null;
}

export function Nav({ activeLink = null }: NavProps) {
  const [stuck, setStuck] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMegaId, setOpenMegaId] = useState<string | null>(null);
  const [megaSwitching, setMegaSwitching] = useState(false);
  const openMegaIdRef = useRef<string | null>(null);
  const openTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navShellRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const productsActive =
    activeLink === "products" || pathname.startsWith("/products");
  const solutionsActive =
    activeLink === "solutions" || pathname.startsWith("/solutions");

  const clearMegaTimers = useCallback(() => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const setMega = useCallback((id: string | null) => {
    const previous = openMegaIdRef.current;
    openMegaIdRef.current = id;
    setMegaSwitching(previous !== null && id !== null && previous !== id);
    setOpenMegaId(id);
  }, []);

  const closeMegaMenu = useCallback(() => {
    clearMegaTimers();
    setMega(null);
  }, [clearMegaTimers, setMega]);

  const openMegaMenu = useCallback(
    (id: string) => {
      clearMegaTimers();
      setMega(id);
    },
    [clearMegaTimers, setMega],
  );

  const toggleMegaMenu = useCallback(
    (id: string) => {
      if (openMegaIdRef.current === id) closeMegaMenu();
      else openMegaMenu(id);
    },
    [closeMegaMenu, openMegaMenu],
  );

  // Opening from rest waits briefly so a pointer sweeping across the nav
  // doesn't flash menus; once a menu is open, moving between triggers swaps instantly.
  const hoverMegaStart = useCallback(
    (id: string) => {
      clearMegaTimers();
      if (openMegaIdRef.current !== null) {
        setMega(id);
        return;
      }
      openTimerRef.current = setTimeout(() => {
        openTimerRef.current = null;
        setMega(id);
      }, MEGA_OPEN_DELAY);
    },
    [clearMegaTimers, setMega],
  );

  const hoverMegaEnd = useCallback(() => {
    clearMegaTimers();
    if (openMegaIdRef.current === null) return;
    closeTimerRef.current = setTimeout(() => {
      closeTimerRef.current = null;
      setMega(null);
    }, MEGA_CLOSE_DELAY);
  }, [clearMegaTimers, setMega]);

  useEffect(() => clearMegaTimers, [clearMegaTimers]);

  useEffect(() => {
    setMobileOpen(false);
    closeMegaMenu();
  }, [pathname, closeMegaMenu]);

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setStuck(window.scrollY > 64);
        ticking = false;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (stuck) {
      setMobileOpen(false);
      closeMegaMenu();
    }
  }, [stuck, closeMegaMenu]);

  useEffect(() => {
    if (!openMegaId) return;

    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (navShellRef.current?.contains(target)) return;
      closeMegaMenu();
    };

    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [openMegaId, closeMegaMenu]);

  const linkClass = (key: ActiveLink) =>
    `nav-link${activeLink === key ? " active" : ""}`;

  const navLinks = (
    <>
      {navMegaMenus.map((menu) => (
        <NavMegaMenu
          key={menu.id}
          menu={menu}
          isOpen={openMegaId === menu.id}
          onOpen={() => openMegaMenu(menu.id)}
          onToggle={() => toggleMegaMenu(menu.id)}
          onHoverStart={() => hoverMegaStart(menu.id)}
          onHoverEnd={hoverMegaEnd}
          onClose={closeMegaMenu}
          isActive={
            menu.id === "products"
              ? productsActive
              : menu.id === "solutions"
                ? solutionsActive
                : false
          }
        />
      ))}
      <Link
        href="/company"
        className={linkClass("teams")}
        aria-current={activeLink === "teams" ? "page" : undefined}
        onMouseEnter={closeMegaMenu}
      >
        Team
      </Link>
      <Link
        href="/blog"
        className={linkClass("blog")}
        onMouseEnter={closeMegaMenu}
      >
        Blog
      </Link>
    </>
  );

  return (
    <nav
      className={`nav${stuck ? " nav--stuck" : ""}${mobileOpen ? " nav--mobile-open" : ""}${openMegaId ? " nav--mega-open" : ""}${megaSwitching ? " nav--mega-switching" : ""}`}
      id="nav"
    >
      <AnnouncementBar config={siteAnnouncement} />

      <div
        className="nav-mega-backdrop"
        aria-hidden="true"
        onClick={closeMegaMenu}
      />

      <div ref={navShellRef} className="nav-shell">
        <Link
          href="/"
          className="nav-logo nav-logo--outside"
          aria-hidden={stuck}
          tabIndex={stuck ? -1 : undefined}
          onMouseEnter={closeMegaMenu}
        >
          <Image
            src="/images/Axiler-Logo-use-light.png"
            alt="Axiler"
            width={1491}
            height={533}
            priority
            style={{ height: "34px", width: "auto" }}
          />
          <span className="nav-logo-fallback" style={{ display: "none" }}>
            axiler
          </span>
        </Link>

        <div className="nav-pill nav-pill--desktop">
          <div className="nav-links">{navLinks}</div>
          <div className="nav-actions nav-actions--in-pill">
            <Link
              href={demoPath}
              className="nav-link"
              onMouseEnter={closeMegaMenu}
            >
              Partner
            </Link>
            <BookDemoCta variant="nav-pill" onMouseEnter={closeMegaMenu} />
          </div>
        </div>

        <div
          className="nav-actions nav-actions--outside nav-actions--desktop"
          aria-hidden={stuck}
        >
          <Link
            href={demoPath}
            className="btn btn-outline btn-nav-outline"
            onMouseEnter={closeMegaMenu}
          >
            <span className="nav-partner-label--full">Apply as a Partner</span>
            <span className="nav-partner-label--short">Partner</span>
          </Link>
          <BookDemoCta variant="navy-compact" onMouseEnter={closeMegaMenu} />
        </div>

        <NavMobileMenu
          open={mobileOpen}
          onToggle={() => setMobileOpen((value) => !value)}
          onClose={() => setMobileOpen(false)}
          activeLink={activeLink}
          productsActive={productsActive}
          solutionsActive={solutionsActive}
        />
      </div>
    </nav>
  );
}
