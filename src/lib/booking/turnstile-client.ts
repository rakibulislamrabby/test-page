"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** Amplify / local may use either casing. */
const SITE_KEY =
  process.env.NEXT_PUBLIC_turnstile_site_key ?? process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
/** Local `next dev` only. Production builds still require a solved check. */
const SKIP_FOR_LOCAL_DEV = process.env.NODE_ENV === "development";
const TURNSTILE_ACTION = "book_slot";

interface Turnstile {
  render: (container: HTMLElement, options: Record<string, unknown>) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
}

declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

let loading: Promise<Turnstile> | null = null;

function loadTurnstile(): Promise<Turnstile> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  loading ??= new Promise<Turnstile>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error("Turnstile missing")));
    script.onerror = () => {
      loading = null;
      script.remove();
      reject(new Error("Turnstile failed to load"));
    };
    document.head.appendChild(script);
  });
  return loading;
}

function widgetLanguage(locale: string) {
  if (locale === "zh") return "zh-CN";
  if (locale === "zh-TW") return "zh-TW";
  return locale.split("-")[0] || "auto";
}

/**
 * Visible Turnstile check. Attach `containerRef` only after a day and time are chosen.
 * Confirm stays blocked until `solved` is true. The token is checked on the server.
 */
export function useTurnstile(locale = "en") {
  const widget = useRef<{ api: Turnstile; id: string } | null>(null);
  const token = useRef<string | null>(null);
  const [solved, setSolved] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (SITE_KEY && !SKIP_FOR_LOCAL_DEV) loadTurnstile().catch(() => {});
  }, []);

  const containerRef = useCallback((node: HTMLDivElement | null) => {
    if (!node || !SITE_KEY || SKIP_FOR_LOCAL_DEV) return;
    let cancelled = false;
    token.current = null;
    setSolved(false);
    setFailed(false);

    // Phones use the 150px widget so it cannot stretch the booking card.
    const narrow = window.matchMedia("(max-width: 720px)");

    loadTurnstile()
      .then((api) => {
        if (cancelled) return;
        const id = api.render(node, {
          sitekey: SITE_KEY,
          action: TURNSTILE_ACTION,
          theme: "light",
          language: widgetLanguage(locale),
          size: narrow.matches ? "compact" : "flexible",
          "refresh-expired": "auto",
          callback: (value: string) => {
            token.current = value;
            setFailed(false);
            setSolved(true);
          },
          "error-callback": () => {
            token.current = null;
            setSolved(false);
            setFailed(true);
          },
          "expired-callback": () => {
            token.current = null;
            setSolved(false);
          },
          "timeout-callback": () => {
            token.current = null;
            setSolved(false);
            setFailed(true);
          },
        });
        widget.current = { api, id };
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
      token.current = null;
      setSolved(false);
      setFailed(false);
      if (widget.current) widget.current.api.remove(widget.current.id);
      widget.current = null;
    };
  }, [locale]);

  const retry = useCallback(() => {
    setFailed(false);
    token.current = null;
    setSolved(false);
    const current = widget.current;
    if (!current) return;
    current.api.reset(current.id);
  }, []);

  const getToken = useCallback(async () => {
    if (!SITE_KEY || SKIP_FOR_LOCAL_DEV) return "";
    for (let waited = 0; !widget.current && waited < 10_000; waited += 100) {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    if (!widget.current) throw new Error("Turnstile not ready");
    if (!token.current) throw new Error("Turnstile not solved");
    const value = token.current;
    token.current = null;
    setSolved(false);
    widget.current.api.reset(widget.current.id);
    return value;
  }, []);

  return { containerRef, getToken, retry, solved, failed, enabled: Boolean(SITE_KEY) && !SKIP_FOR_LOCAL_DEV };
}
