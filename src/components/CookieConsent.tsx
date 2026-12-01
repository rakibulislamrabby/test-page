"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createTranslator } from "next-intl";
import { useEffect, useState } from "react";
import { LucideIcon } from "@/components/LucideIcon";
import {
  readCookieConsent,
  writeCookieConsent,
} from "@/lib/cookie-consent";
import { localeFromPath, localePath, type Locale } from "@/i18n/routing";
import en from "../../messages/en/CookieConsent.json";
import id from "../../messages/id/CookieConsent.json";
import ms from "../../messages/ms/CookieConsent.json";
import th from "../../messages/th/CookieConsent.json";
import zh from "../../messages/zh/CookieConsent.json";
import zhTW from "../../messages/zh-TW/CookieConsent.json";
import "./CookieConsent.css";

const COOKIE_CATEGORIES = [
  { id: "essential" as const, required: true },
  { id: "analytics" as const, required: false },
  { id: "marketing" as const, required: false },
] as const;

const dictionaries = { en, th, id, ms, zh, "zh-TW": zhTW } satisfies Record<Locale, typeof en>;

/** Rendered outside the locale layouts, so the language comes from the URL. */
function useCookieTranslations() {
  const locale = localeFromPath(usePathname() || "/");
  return {
    locale,
    t: createTranslator({
      locale,
      messages: { CookieConsent: dictionaries[locale] },
      namespace: "CookieConsent",
    }),
  };
}

export function CookieConsent() {
  const { locale, t } = useCookieTranslations();
  const [open, setOpen] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const saved = readCookieConsent();
    if (!saved) {
      setOpen(true);
      return;
    }
    setAnalytics(saved.analytics);
    setMarketing(saved.marketing);
  }, []);

  const save = (nextAnalytics: boolean, nextMarketing: boolean) => {
    writeCookieConsent({ essential: true, analytics: nextAnalytics, marketing: nextMarketing });
    setAnalytics(nextAnalytics);
    setMarketing(nextMarketing);
    setOpen(false);
    setShowPrefs(false);
  };

  const openPreferences = () => {
    setShowPrefs(true);
  };

  if (!open) return null;

  return (
    <div
      className="cookie-consent"
      role="dialog"
      aria-labelledby="cookie-consent-title"
      aria-describedby={showPrefs ? "cookie-consent-prefs-desc" : "cookie-consent-desc"}
      aria-live="polite"
    >
      <div className="cookie-consent__inner">
        {!showPrefs ? (
          <>
            <div className="cookie-consent__head">
              <div className="cookie-consent__icon" aria-hidden>
                <LucideIcon name="cookie" size={18} />
              </div>
              <div>
                <h2 id="cookie-consent-title" className="cookie-consent__title">
                  {t("title")}
                  <span className="cookie-consent__badge">{t("badge")}</span>
                </h2>
                <p id="cookie-consent-desc" className="cookie-consent__text">
                  {t.rich("text", {
                    link: (chunks) => (
                      <Link href={localePath(locale, "/privacy-policy")}>{chunks}</Link>
                    ),
                  })}
                </p>
              </div>
            </div>

            <div className="cookie-consent__actions">
              <button
                type="button"
                className="cookie-consent__btn cookie-consent__btn--primary"
                onClick={() => save(true, true)}
              >
                {t("acceptAll")}
              </button>
              <button
                type="button"
                className="cookie-consent__btn cookie-consent__btn--ghost"
                onClick={() => save(false, false)}
              >
                {t("rejectOptional")}
              </button>
              <button
                type="button"
                className="cookie-consent__btn cookie-consent__btn--link"
                onClick={openPreferences}
              >
                {t("manage")}
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="cookie-consent__prefs-head">
              <h2 id="cookie-consent-title" className="cookie-consent__title">
                {t("prefsTitle")}
              </h2>
              <p id="cookie-consent-prefs-desc" className="cookie-consent__text">
                {t.rich("prefsText", { strong: (chunks) => <strong>{chunks}</strong> })}
              </p>
            </div>

            <div className="cookie-consent__prefs">
              {COOKIE_CATEGORIES.map((category) => {
                const isEssential = category.id === "essential";
                const enabled = isEssential
                  ? true
                  : category.id === "analytics"
                    ? analytics
                    : marketing;
                const toggleId = `cookie-pref-${category.id}`;
                const label = t(`categories.${category.id}.label`);

                return (
                  <div key={category.id} className="cookie-consent__pref">
                    <div className="cookie-consent__pref-copy">
                      <div className="cookie-consent__pref-top">
                        <label
                          htmlFor={isEssential ? undefined : toggleId}
                          className="cookie-consent__pref-label"
                        >
                          {label}
                        </label>
                        {isEssential ? (
                          <span className="cookie-consent__pref-tag cookie-consent__pref-tag--required">
                            {t("required")}
                          </span>
                        ) : (
                          <span className="cookie-consent__pref-tag">{t("optional")}</span>
                        )}
                      </div>
                      <p className="cookie-consent__pref-note">
                        {t(`categories.${category.id}.description`)}
                      </p>
                      <p className="cookie-consent__pref-examples">
                        {t("examples", { examples: t(`categories.${category.id}.examples`) })}
                      </p>
                    </div>

                    {isEssential ? (
                      <span
                        className="cookie-consent__pref-locked"
                        aria-label={t("alwaysOnAria")}
                      >
                        {t("alwaysOn")}
                      </span>
                    ) : (
                      <div className="cookie-consent__pref-control">
                        <span
                          className={`cookie-consent__pref-status${enabled ? " cookie-consent__pref-status--on" : ""}`}
                          aria-hidden
                        >
                          {enabled ? t("on") : t("off")}
                        </span>
                        <button
                          id={toggleId}
                          type="button"
                          role="switch"
                          aria-checked={enabled}
                          aria-label={t("toggleAria", {
                            label,
                            state: enabled ? t("stateOn") : t("stateOff"),
                          })}
                          className={`cookie-consent__toggle${enabled ? " cookie-consent__toggle--on" : ""}`}
                          onClick={() => {
                            if (category.id === "analytics") {
                              setAnalytics((value) => !value);
                            } else {
                              setMarketing((value) => !value);
                            }
                          }}
                        >
                          <span className="cookie-consent__toggle-thumb" aria-hidden />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="cookie-consent__actions cookie-consent__actions--prefs">
              <button
                type="button"
                className="cookie-consent__btn cookie-consent__btn--primary"
                onClick={() => save(analytics, marketing)}
              >
                {t("save")}
              </button>
              <button
                type="button"
                className="cookie-consent__btn cookie-consent__btn--ghost"
                onClick={() => save(true, true)}
              >
                {t("acceptAll")}
              </button>
              <button
                type="button"
                className="cookie-consent__btn cookie-consent__btn--ghost"
                onClick={() => save(false, false)}
              >
                {t("rejectOptional")}
              </button>
              <button
                type="button"
                className="cookie-consent__btn cookie-consent__btn--link"
                onClick={() => setShowPrefs(false)}
              >
                {t("back")}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
