"use client";

import NextLink from "next/link";
import { useLocale } from "next-intl";
import type { ComponentProps } from "react";
import { localePath } from "./routing";

type LinkProps = ComponentProps<typeof NextLink>;

/** `next/link` that keeps the visitor in the current language. */
export function Link({ href, ...props }: LinkProps) {
  const locale = useLocale();
  const localized =
    typeof href === "string"
      ? localePath(locale, href)
      : href.pathname
        ? { ...href, pathname: localePath(locale, href.pathname) }
        : href;

  return <NextLink href={localized} {...props} />;
}
