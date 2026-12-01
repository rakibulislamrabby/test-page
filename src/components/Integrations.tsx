"use client";

import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import "./Integrations.css";

type IntegrationLogo = {
  name: string;
  src: string;
};

function toolLogo(file: string) {
  return `/assets/integration-tools/${encodeURIComponent(file)}`;
}

const INTEGRATION_LOGOS: IntegrationLogo[] = [
  { name: "Semgrep", src: toolLogo("semgrep.jpeg") },
  { name: "Snyk", src: toolLogo("snyk.svg") },
  { name: "Socket", src: toolLogo("socket.svg") },
  { name: "SonarQube", src: toolLogo("sonarqube.svg") },
  { name: "Aikido", src: toolLogo("aikido.jpeg") },
  { name: "Cloudflare", src: toolLogo("cloudflare.svg") },
  { name: "Wiz", src: toolLogo("wiz.jpeg") },
  { name: "Corgea", src: toolLogo("corgea.png") },
  { name: "GitHub", src: toolLogo("github.svg") },
  { name: "GitLab", src: toolLogo("gitlab.svg") },
  { name: "AWS", src: toolLogo("aws.svg") },
  { name: "GCP", src: toolLogo("gcp.svg") },
  { name: "Azure", src: toolLogo("azure.jpeg") },
  { name: "Slack", src: toolLogo("slack.svg") },
  { name: "Atlassian", src: toolLogo("atlassian.svg") },
  { name: "Monday.com", src: toolLogo("monday.svg") },
  { name: "Notion", src: toolLogo("notion.svg") },
];

function buildMarqueeRow(shift: number): IntegrationLogo[] {
  const count = INTEGRATION_LOGOS.length;
  return Array.from({ length: count }, (_, index) => {
    return INTEGRATION_LOGOS[(index + shift) % count];
  });
}

const INTEGRATION_ROWS: IntegrationLogo[][] = [
  buildMarqueeRow(0),
  buildMarqueeRow(6),
  buildMarqueeRow(12),
];

export type IntegrationsLabels = {
  eyebrow: string;
  title: string;
  sub: string;
  /** Alt text template; `{name}` is replaced with the tool name. */
  logoAlt: string;
};

const DEFAULT_LABELS: IntegrationsLabels = {
  eyebrow: "Seamless integration",
  title: "Integrates into ecosystems you already trust",
  sub: "Connect Athena to the SAST, DAST, WAF, SCA, and CSPM tools you already run. Resolve ingests and correlates their findings in minutes, with no rip-and-replace.",
  logoAlt: "{name} logo",
};

function IntegrationLogoTile({ logo, altTemplate }: { logo: IntegrationLogo; altTemplate: string }) {
  return (
    <div className="home-integrations__tile" title={logo.name}>
      <img
        src={logo.src}
        alt={altTemplate.replace("{name}", logo.name)}
        className="home-integrations__logo"
        width={96}
        height={32}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

function IntegrationMarqueeSet({
  row,
  prefix,
  ariaHidden,
  altTemplate,
}: {
  row: IntegrationLogo[];
  prefix: string;
  ariaHidden?: boolean;
  altTemplate: string;
}) {
  return (
    <div className="home-integrations__set" aria-hidden={ariaHidden}>
      {row.map((logo, index) => (
        <IntegrationLogoTile
          key={`${prefix}-${index}-${logo.name}`}
          logo={logo}
          altTemplate={altTemplate}
        />
      ))}
    </div>
  );
}

function IntegrationRow({
  row,
  rowIndex,
  animating,
  altTemplate,
}: {
  row: IntegrationLogo[];
  rowIndex: number;
  animating: boolean;
  altTemplate: string;
}) {
  const trackClass = [
    "home-integrations__track",
    rowIndex !== 1 ? "home-integrations__track--reverse" : "",
    rowIndex === 1 ? "home-integrations__track--mid" : "",
    animating ? "" : "home-integrations__track--paused",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="home-integrations__row">
      <div className={trackClass}>
        <IntegrationMarqueeSet row={row} prefix={`row-${rowIndex}-a`} altTemplate={altTemplate} />
        <IntegrationMarqueeSet
          row={row}
          prefix={`row-${rowIndex}-b`}
          ariaHidden
          altTemplate={altTemplate}
        />
      </div>
    </div>
  );
}

export function Integrations({ labels = DEFAULT_LABELS }: { labels?: IntegrationsLabels }) {
  const { ref, isIntersecting } = useIntersectionObserver<HTMLElement>({
    threshold: 0,
    rootMargin: "120px 0px",
    triggerOnce: false,
  });

  return (
    <section id="integrations" className="section home-integrations" ref={ref}>
      <div className="section-inner">
        <div className="home-integrations__header fade">
          <div className="home-integrations__eyebrow">{labels.eyebrow}</div>
          <h2 className="home-integrations__title">{labels.title}</h2>
          <p className="home-integrations__sub">{labels.sub}</p>
        </div>
      </div>

      <div className="home-integrations__rows fade">
        {INTEGRATION_ROWS.map((row, rowIndex) => (
          <IntegrationRow
            key={rowIndex}
            row={row}
            rowIndex={rowIndex}
            animating={isIntersecting}
            altTemplate={labels.logoAlt}
          />
        ))}
      </div>
    </section>
  );
}
