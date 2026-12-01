"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { localePath, stripLocale } from "@/i18n/routing";

/** Links to the English version of the current page (plain `next/link`, so it is never re-prefixed). */
export function EnglishVersionLink({ href, children }: { href?: string; children: ReactNode }) {
  const pathname = usePathname();
  return <Link href={href ?? localePath("en", stripLocale(pathname))}>{children}</Link>;
}
