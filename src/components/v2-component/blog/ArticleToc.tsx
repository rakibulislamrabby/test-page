"use client";

import { useEffect, useState } from "react";

const items = [
  { id: "rollout-gap", label: "The rollout gap" },
  { id: "why-patching-takes-time", label: "Why patching takes time" },
  { id: "protection-during-rollout", label: "Protection during rollout" },
  { id: "connected-security-layers", label: "Connected security layers" },
  { id: "act-before-the-rollout-ends", label: "Act before the rollout ends" },
];

export function ArticleToc() {
  const [active, setActive] = useState(items[0].id);

  useEffect(() => {
    const nodes = items
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => Boolean(node));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.15, 0.4] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="php2shell__toc" aria-label="In this article">
      <p>In this article</p>
      {items.map((item) => (
        <a key={item.id} href={`#${item.id}`} className={active === item.id ? "is-active" : undefined}>
          {item.label}
        </a>
      ))}
    </nav>
  );
}
