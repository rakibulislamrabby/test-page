"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";
import { COOKIE_CONSENT_KEY, readCookieConsent } from "@/lib/cookie-consent";
import { zoomInfoConfig } from "@/lib/zoominfo";

function subscribe(onChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === COOKIE_CONSENT_KEY) onChange();
  };
  window.addEventListener("axiler:cookie-consent", onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener("axiler:cookie-consent", onChange);
    window.removeEventListener("storage", onStorage);
  };
}

const hasMarketingConsent = () => readCookieConsent()?.marketing === true;

/** Loads ZoomInfo WebSights only in production and only after marketing consent. */
export function ZoomInfoTracking() {
  const allowed = useSyncExternalStore(subscribe, hasMarketingConsent, () => false);
  const { projectKey, tagUrl } = zoomInfoConfig;

  if (!allowed || !projectKey || process.env.NODE_ENV !== "production") return null;

  // The project key must be on window before zi-tag.js executes, so both steps share one script.
  return (
    <Script id="zoominfo-websights" strategy="lazyOnload">
      {`window.ZIProjectKey=${JSON.stringify(projectKey)};` +
        `var zi=document.createElement("script");zi.async=true;` +
        `zi.src=${JSON.stringify(tagUrl)};document.body.appendChild(zi);`}
    </Script>
  );
}
