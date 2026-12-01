"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { hashRedirects, withTrailingSlash } from "@/lib/static-redirects";

type StaticRedirectProps = {
  href: string;
  label?: string;
};

export function StaticRedirect({ href, label }: StaticRedirectProps) {
  const t = useTranslations("Common.redirect");
  const target = withTrailingSlash(href);

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    const nextHash = hash ? `#${hashRedirects[hash] ?? hash}` : "";
    window.location.replace(`${target}${nextHash}`);
  }, [target]);

  return (
    <main
      style={{
        minHeight: "40vh",
        display: "grid",
        placeItems: "center",
        padding: "2rem",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <p>
        {t.rich("movedTo", {
          label: label ?? target,
          link: (chunks) => <a href={target}>{chunks}</a>,
        })}
      </p>
    </main>
  );
}
