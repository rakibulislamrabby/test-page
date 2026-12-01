"use client";

import { ArrowUpRight } from "lucide-react";
import { LucideIcon as Icon } from "@/components/LucideIcon";
import { athenaModules, type AthenaModule } from "@/content/athena-modules";
import { Link } from "@/i18n/navigation";

function MiniWaap() {
  return (
    <div className="v2-mini is-waap" aria-hidden="true">
      <span className="v2-mini__chip is-bad">POST /api/orders</span>
      <i className="v2-mini__flow" />
      <span className="v2-mini__node">
        <Icon name="shield" size={16} />
      </span>
      <i className="v2-mini__flow" />
      <span className="v2-mini__chip is-block">403 blocked</span>
    </div>
  );
}

function MiniCode() {
  return (
    <div className="v2-mini is-code" aria-hidden="true">
      <div className="v2-mini__code">
        <b className="v2-mini__scan" />
        <p>
          <em>{'query = f"SELECT * … id={uid}"'}</em>
        </p>
        <p>return db.execute(query)</p>
      </div>
      <span className="v2-mini__chip is-bad">CWE-89 · reachable</span>
    </div>
  );
}

function MiniDast() {
  return (
    <div className="v2-mini is-dast" aria-hidden="true">
      <ol>
        <li>probing /api/orders</li>
        <li className="is-hot">SQLi confirmed</li>
        <li>CVSS 9.8 · AXION ready</li>
      </ol>
    </div>
  );
}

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

function MiniVisual({ type }: { type: AthenaModule["visual"] }) {
  if (type === "waap") return <MiniWaap />;
  if (type === "code") return <MiniCode />;
  if (type === "dast") return <MiniDast />;
  return <MiniCloud />;
}

export function HubSurfaces({
  tone = "athena",
}: {
  tone?: "athena" | "resolve";
}) {
  return (
    <div className={`v2-surfaces${tone === "resolve" ? " is-resolve" : ""}`}>
      {athenaModules.map((module, index) => (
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
            <div className="v2-surface__frame">
              <div className="v2-surface__bar">
                <span>
                  <i />
                  <i />
                  <i />
                </span>
                <b>{module.label}</b>
                <em>Illustrative</em>
              </div>
              <MiniVisual type={module.visual} />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
