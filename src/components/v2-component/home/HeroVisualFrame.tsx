"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

const SCENE_WIDTH = 600;

export function HeroVisualFrame({ children }: { children: ReactNode }) {
  const frameRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    const canvas = frame?.querySelector<HTMLElement>(".v2-visual__canvas");
    if (!frame || !canvas) return;

    const apply = () => {
      const width = frame.clientWidth;
      if (width <= 0) return;
      canvas.style.setProperty("--v2-hero-scale", String(width / SCENE_WIDTH));
    };

    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="v2-visual" ref={frameRef} aria-hidden="true">
      <div className="v2-visual__scale">{children}</div>
    </div>
  );
}
