"use client";

import { useEffect } from "react";

/** The root layout owns <html lang="en">; override it while a translated page is mounted. */
export function HtmlLang({ lang }: { lang: string }) {
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.lang;
    root.lang = lang;
    return () => {
      root.lang = previous;
    };
  }, [lang]);

  return null;
}
