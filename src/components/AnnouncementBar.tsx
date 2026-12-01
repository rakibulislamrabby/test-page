"use client";

import Link from "next/link";
import { LucideIcon } from "@/components/LucideIcon";
import type { AnnouncementConfig } from "@/content/announcement";
import "./AnnouncementBar.css";

interface AnnouncementBarProps {
  config: AnnouncementConfig;
}

/** Dismissal lives on <html> only, so it lasts until the next full page load. */
export function AnnouncementBar({ config }: AnnouncementBarProps) {
  const dismiss = () => {
    document.documentElement.setAttribute("data-announce-hidden", "");
  };

  return (
    <div className="announce-bar" role="region" aria-label={`${config.label} announcement`}>
      <div className="announce-bar__inner">
        <Link href={config.cta.href} className="announce-bar__content">
          <span className="announce-bar__label">
            <span className="announce-bar__pulse" aria-hidden />
            {config.label}
          </span>
          <span className="announce-bar__message announce-bar__message--full">
            {config.message}
          </span>
          <span className="announce-bar__message announce-bar__message--short">
            {config.shortMessage}
          </span>
          <span className="announce-bar__meta">
            <LucideIcon name="calendar-days" size={13} />
            {config.meta}
          </span>
          <span className="announce-bar__cta">
            {config.cta.label}
            <LucideIcon name="arrow-right" size={13} />
          </span>
        </Link>
        <button
          type="button"
          className="announce-bar__close"
          aria-label="Dismiss announcement"
          onClick={dismiss}
        >
          <LucideIcon name="x" size={14} />
        </button>
      </div>
    </div>
  );
}
