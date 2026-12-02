"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { LucideIcon as Icon } from "@/components/LucideIcon";
import { athenaModules, type AthenaModule } from "@/content/athena-modules";
import { Link } from "@/i18n/navigation";

function MiniCloud() {
  return (
    <div className="v2-mini is-cloud" aria-hidden="true">
      <span className="v2-mini__chip is-bad">s3://billing-exports · public</span>
      <div className="v2-mini__meter">
        <i />
        <span>Suggested weight · critical</span>
      </div>
    </div>
  );
}

function ModuleShot({ module }: { module: AthenaModule }) {
  if (!module.image) return <MiniCloud />;

  return (
    <div className="v2-surface__shot">
      <Image
        src={module.image}
        alt={module.imageAlt ?? `${module.label} dashboard`}
        width={1512}
        height={957}
        sizes="(max-width: 900px) 100vw, 560px"
        className="v2-surface__img"
      />
    </div>
  );
}

export function HubSurfaces({
  tone = "athena",
}: {
  tone?: "athena" | "resolve";
}) {
  const modules = tone === "resolve" ? athenaModules.filter((module) => module.id !== "cloud") : athenaModules;
  return (
    <div className={`v2-surfaces${tone === "resolve" ? " is-resolve" : ""}`}>
      {modules.map((module, index) => (
        <article
          key={module.id}
          id={`module-${module.id}`}
          className={`v2-surface${index % 2 === 1 ? " is-flip" : ""}`}
        >
          <div className="v2-surface__copy">
            <p className="v2-eyebrow">
              <Icon name={module.icon} size={13} />
              {module.kicker}
            </p>
            <h3>{module.title}</h3>
            <p>{module.solution}</p>
            <ul>
              {module.outcomes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link href={module.href}>
              Explore {module.label}
              <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
          <div className="v2-surface__visual">
            <div className={`v2-surface__frame${module.image ? " is-shot" : ""}`}>
              <div className="v2-surface__bar">
                <span>
                  <i />
                  <i />
                  <i />
                </span>
                <b>{module.label}</b>
                <em>{module.image ? "Dashboard" : "Preview"}</em>
              </div>
              <ModuleShot module={module} />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
