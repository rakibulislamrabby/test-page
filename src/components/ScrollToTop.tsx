"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { usePathname } from "next/navigation";
import { localeFromPath, type Locale } from "@/i18n/routing";
import "./ScrollToTop.css";

const SHOW_AFTER_PX = 400;

const backToTop: Record<Locale, string> = {
  en: "Back to top",
  th: "กลับขึ้นด้านบน",
  id: "Kembali ke atas",
  ms: "Kembali ke atas",
  zh: "返回顶部",
  "zh-TW": "回到頂端",
};

export function ScrollToTop() {
  const label = backToTop[localeFromPath(usePathname() || "/")];
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setVisible(window.scrollY > SHOW_AFTER_PX);
        ticking = false;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      className={`scroll-to-top${visible ? " scroll-to-top--visible" : ""}`}
      onClick={scrollToTop}
      aria-label={label}
      title={label}
    >
      <ArrowUp size={20} strokeWidth={2.25} aria-hidden="true" />
    </button>
  );
}
