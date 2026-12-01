"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { CN, ID, MY, TH, TW, US } from "country-flag-icons/react/3x2";
import { localeOptions, localePath, routing, type Locale } from "@/i18n/routing";

const flags = { en: US, th: TH, id: ID, ms: MY, zh: CN, "zh-TW": TW } as const satisfies Record<Locale, unknown>;

/** Same page in another language. */
function useLocaleHref() {
  const pathname = usePathname() || "/";
  return (locale: Locale) => localePath(locale, pathname);
}

export function LocaleSwitcher({ tabIndex }: { tabIndex?: number }) {
  const locale = useLocale();
  const t = useTranslations("LocaleSwitcher");
  const hrefFor = useLocaleHref();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const CurrentFlag = flags[locale];

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={`v2-lang${open ? " is-open" : ""}`} ref={rootRef}>
      <button
        type="button"
        className="v2-lang__trigger"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`${t("label")}: ${localeOptions[locale].name}`}
        tabIndex={tabIndex}
        onClick={() => setOpen((value) => !value)}
      >
        <CurrentFlag className="v2-lang__flag" aria-hidden="true" />
        <ChevronDown size={13} aria-hidden="true" />
      </button>
      {open ? (
        <ul className="v2-lang__menu" aria-label={t("label")}>
          {routing.locales.map((option) => {
            const Flag = flags[option];
            const selected = option === locale;
            return (
              <li key={option}>
                <Link
                  href={hrefFor(option)}
                  hrefLang={option}
                  lang={option}
                  aria-current={selected ? "true" : undefined}
                  className={selected ? "is-on" : undefined}
                  onClick={() => setOpen(false)}
                >
                  <Flag className="v2-lang__flag" aria-hidden="true" />
                  <span>
                    <strong>{localeOptions[option].name}</strong>
                    <small>{localeOptions[option].englishName}</small>
                  </span>
                  {selected ? <Check size={14} aria-hidden="true" /> : null}
                </Link>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}

export function LocaleSwitcherList({ onNavigate }: { onNavigate?: () => void }) {
  const locale = useLocale();
  const hrefFor = useLocaleHref();
  const t = useTranslations("LocaleSwitcher");

  return (
    <nav className="v2-lang-list" aria-label={t("label")}>
      {routing.locales.map((option) => {
        const Flag = flags[option];
        return (
          <Link
            key={option}
            href={hrefFor(option)}
            hrefLang={option}
            lang={option}
            aria-current={option === locale ? "true" : undefined}
            className={option === locale ? "is-on" : undefined}
            onClick={onNavigate}
          >
            <Flag className="v2-lang__flag" aria-hidden="true" />
            {localeOptions[option].name}
          </Link>
        );
      })}
    </nav>
  );
}
