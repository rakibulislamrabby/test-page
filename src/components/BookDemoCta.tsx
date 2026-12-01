"use client";

import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { LucideIcon } from "@/components/LucideIcon";
import { demoPath } from "@/lib/site";
import "./BookDemoCta.css";

type BookDemoCtaVariant =
  | "nav-pill"
  | "navy"
  | "navy-compact"
  | "white"
  | "footer-pill";

interface BookDemoCtaProps {
  variant?: BookDemoCtaVariant;
  className?: string;
  label?: string;
  showIcon?: boolean;
  onClick?: () => void;
  onMouseEnter?: () => void;
}

function SpeedBadge({ showLongLabel = false }: { showLongLabel?: boolean }) {
  const t = useTranslations("Common.demoCta");
  return (
    <span className="demo-cta__speed" title={t("speedTitle")}>
      <LucideIcon name="clock" size={12} />
      <span>&lt;30m</span>
      {showLongLabel ? (
        <span className="demo-cta__speed-label-long">{t("speedLong")}</span>
      ) : null}
    </span>
  );
}

export function BookDemoCta({
  variant = "navy",
  className,
  label,
  showIcon = false,
  onClick,
  onMouseEnter,
}: BookDemoCtaProps) {
  const t = useTranslations("Common");
  const variantClass = {
    "nav-pill": "demo-cta--nav-pill",
    navy: "demo-cta--navy",
    "navy-compact": "demo-cta--navy demo-cta--compact",
    white: "demo-cta--white",
    "footer-pill": "demo-cta--footer-pill",
  }[variant];

  return (
    <Link
      href={demoPath}
      className={`demo-cta ${variantClass}${className ? ` ${className}` : ""}`}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
    >
      <span className="demo-cta__main">
        {showIcon ? <LucideIcon name="calendar" size={16} /> : null}
        {label ?? t("bookDemo")}
      </span>
      <SpeedBadge showLongLabel={variant === "navy" || variant === "white"} />
    </Link>
  );
}

const strong = (chunks: ReactNode) => <strong>{chunks}</strong>;

export function DemoResponseStrip() {
  const t = useTranslations("Common.demoCta");
  return (
    <div className="demo-response-strip" role="status">
      <LucideIcon name="clock" size={18} className="demo-response-strip__icon" />
      <div className="demo-response-strip__copy">
        <div className="demo-response-strip__title">{t("stripTitle")}</div>
        <p className="demo-response-strip__sub">{t.rich("stripSub", { strong })}</p>
      </div>
    </div>
  );
}

export function DemoResponseNote({ children }: { children?: ReactNode }) {
  const t = useTranslations("Common.demoCta");
  return (
    <p className="demo-response-note">
      {children ?? (
        <>
          <LucideIcon name="clock" size={13} />
          {t.rich("note", { strong })}
        </>
      )}
    </p>
  );
}
