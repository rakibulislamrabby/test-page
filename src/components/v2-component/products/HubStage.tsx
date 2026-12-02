"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { LucideIcon as Icon } from "@/components/LucideIcon";
import { Link } from "@/i18n/navigation";

const DWELL_MS = 7200;

type Scene = {
  id: string;
  anchor?: string;
  label: string;
  icon: string;
  kicker: string;
  title: string;
  body: string;
  points: string[];
  href?: string;
  cta?: string;
};

const athenaScenes: Scene[] = [
  {
    id: "waap",
    label: "WAAP",
    icon: "shield",
    kicker: "WAAP",
    title: "WAF and API Security, one edge",
    body: "WAAP watches live traffic and the API surface together. A SQL injection on /api/orders is blocked with a virtual patch while API Security flags shadow and BOLA routes. The probe is shared with code analysis and DAST.",
    points: ["WAF", "API Security", "Shared probe"],
    href: "/products/agentic-waf",
    cta: "Open WAAP · WAF",
  },
  {
    id: "code",
    label: "Code",
    icon: "code-2",
    kicker: "Agentic Code Analysis",
    title: "The same flaw, across every code workflow",
    body: "Agentic Code Analysis reads the string-built query in SAST, checks Secrets and IaC, scans SCA, Mobile Apps, and Container Images, then maps the risk in Compliance Mapper — all sharing reachability with WAAP and DAST.",
    points: ["SAST", "Secrets · IaC · SCA", "Mobile · Containers · Compliance"],
    href: "/products/agentic-code-analysis",
    cta: "Open code analysis",
  },
  {
    id: "dast",
    label: "DAST",
    icon: "radar",
    kicker: "DAST",
    title: "Hosts, issues, artifacts, then AXION",
    body: "DAST opens a host session and replays the route. Issues confirm the injection with CVSS, Artifacts keep the report, and the Assistant drafts the fix. That proof joins the finding WAAP and code already opened.",
    points: ["Hosts", "Issues · Artifacts", "Assistant"],
    href: "/products/agentic-dast",
    cta: "Open DAST",
  },
  {
    id: "cloud",
    label: "Cloud",
    icon: "cloud",
    kicker: "Cloud Security",
    title: "Exposure suggests the weight",
    body: "Cloud Security sees billing-exports open to the internet and an IAM role with more permission than the job needs. It suggests a critical weight. Your team confirms or overrides that in Resolve.",
    points: ["Posture", "IAM review", "Resolve weight"],
    href: "/products/agentic-cloud-security",
    cta: "Open cloud security",
  },
];

const resolveScenes: Scene[] = [
  {
    id: "ingest",
    anchor: "scanner-ingestion",
    label: "Ingest",
    icon: "plug",
    kicker: "Sources",
    title: "Athena findings, one intake",
    body: "Resolve takes the SQLi from WAAP, the reachable path from code analysis, and the live proof from DAST, then keeps them as one finding.",
    points: ["WAAP", "Code analysis", "DAST"],
  },
  {
    id: "correlate",
    anchor: "correlation",
    label: "Correlate",
    icon: "git-merge",
    kicker: "One finding",
    title: "Five reports become one finding",
    body: "The WAF block, the reachable code path, and the DAST proof describe the same injection. Resolve keeps each tool’s context and collapses the duplicates.",
    points: ["Cross-tool merge", "Context kept", "Duplicates dropped"],
  },
  {
    id: "weight",
    anchor: "asset-weight",
    label: "Weight",
    icon: "scale",
    kicker: "Your call",
    title: "Suggested, then confirmed by your team",
    body: "Cloud exposure suggests the asset is critical. Resolve does not lock that in. Someone on your team confirms it, or sets a different weight, before the queue is ordered.",
    points: ["Suggested weight", "Human override", "Then it ranks"],
  },
  {
    id: "rank",
    anchor: "prioritization",
    label: "Rank",
    icon: "list-checks",
    kicker: "The queue",
    title: "The order of work, not another inbox",
    body: "Exploitability, reachability, and the weight you verified put SQLi on /api/orders and the public bucket ahead of the noise.",
    points: ["Exploitability", "Reachability", "Business weight"],
  },
  {
    id: "approve",
    anchor: "human-approval",
    label: "Approve",
    icon: "user-check",
    kicker: "Human approval",
    title: "A person ships the fix",
    body: "Nothing leaves on its own. Approval carries the full context from every agent. The agents can retest until that risk is gone.",
    points: ["One approval", "Full context", "Retest after"],
  },
];

function SceneView({ id }: { id: string }) {
  if (id === "waap") return <WaapScene />;
  if (id === "code") return <CodeScene />;
  if (id === "dast") return <DastScene />;
  if (id === "cloud") return <CloudScene />;
  if (id === "ingest") return <IngestScene />;
  if (id === "correlate") return <CorrelateScene />;
  if (id === "weight") return <WeightScene />;
  if (id === "rank") return <RankScene />;
  return <ApproveScene />;
}

function Bar({ label }: { label: string }) {
  return (
    <div className="v2-scene__bar">
      <span className="v2-scene__dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span>{label}</span>
      <b>Illustrative</b>
    </div>
  );
}

function Foot({ children }: { children: ReactNode }) {
  return <div className="v2-scene__foot">{children}</div>;
}

function WaapScene() {
  return (
    <div className="v2-scene">
      <Bar label="WAAP · WAF + API Security" />
      <div className="v2-scene__stage is-waf">
        <div className="v2-scene__col">
          <p>WAF · incoming</p>
          <span className="v2-chip is-ok d1">GET /health</span>
          <span className="v2-chip is-bad is-pulse d2">
            POST /api/orders
            <em>SQLi</em>
          </span>
          <span className="v2-chip is-ok d3">GET /login</span>
        </div>
        <div className="v2-scene__mid" aria-hidden="true">
          <span className="v2-scene__rail" />
          <span className="v2-scene__pkt" />
          <div className="v2-scene__shield is-hit d4">
            <Icon name="shield" size={22} />
            <strong>WAAP</strong>
            <small>WAF · API</small>
          </div>
          <span className="v2-scene__rail is-out" />
        </div>
        <div className="v2-scene__col">
          <p>API Security</p>
          <span className="v2-chip is-block d5">403 · blocked</span>
          <span className="v2-chip is-bad d6">
            Shadow
            <em>/internal/export</em>
          </span>
          <span className="v2-chip is-share d7">
            BOLA
            <em>/api/orders/{"{id}"}</em>
          </span>
        </div>
      </div>
      <Foot>
        <span className="d5">probe shared</span>
        <i />
        <span className="d6">code analysis</span>
        <i />
        <span className="d7">DAST</span>
      </Foot>
    </div>
  );
}

function CodeScene() {
  return (
    <div className="v2-scene">
      <Bar label="Agentic Code Analysis · orders.py" />
      <div className="v2-scene__stage is-code">
        <div className="v2-code d1">
          <i className="v2-code__scan" aria-hidden="true" />
          <p>
            <span>12</span>
            <em>{'query = f"SELECT * FROM orders WHERE id={uid}"'}</em>
          </p>
          <p>
            <span>13</span>return db.execute(query)
          </p>
          <p>
            <span>14</span>{"# string-built query"}
          </p>
        </div>
        <div className="v2-find d3">
          <strong>SAST · CWE-89</strong>
          <small>Reachable from POST /api/orders</small>
          <div className="v2-find__path" aria-hidden="true">
            <span>route</span>
            <i />
            <span>service</span>
            <i />
            <span>dao</span>
            <i />
            <span className="is-hot">query</span>
          </div>
        </div>
        <div className="v2-scene__tags">
          <span className="v2-chip d4">Secrets</span>
          <span className="v2-chip d5">IaC Misconfig</span>
          <span className="v2-chip d5">SCA</span>
          <span className="v2-chip d6">Mobile Apps</span>
          <span className="v2-chip d6">Container Images</span>
          <span className="v2-chip is-share d7">Compliance Mapper</span>
        </div>
      </div>
      <Foot>
        <span className="d4">same finding as WAAP probe</span>
      </Foot>
    </div>
  );
}

function DastScene() {
  const lines = [
    ["d1", "12:01:04", "Hosts · session on checkout"],
    ["d2", "12:01:06", "probing POST /api/orders"],
    ["d3", "12:01:09", "Issues · payload reflected"],
    ["d4", "12:01:11", "SQLi confirmed · CVSS 9.8"],
    ["d5", "12:01:12", "Artifacts · report ready"],
    ["d6", "12:01:14", "Assistant · parameterize the query"],
  ] as const;
  return (
    <div className="v2-scene">
      <Bar label="DAST · Hosts · Issues · Artifacts · Assistant" />
      <div className="v2-scene__stage is-log">
        <div className="v2-scanhead d1">
          <span>Host · checkout.prod</span>
          <b className="d5">CVSS 9.8</b>
        </div>
        <ol>
          {lines.map(([delay, time, text]) => (
            <li key={text} className={delay}>
              <i />
              <time>{time}</time>
              <span>{text}</span>
            </li>
          ))}
        </ol>
        <div className="v2-meter d3" aria-hidden="true">
          <i />
          <span>Live proof in progress</span>
        </div>
      </div>
      <Foot>
        <span className="d6">proof joins WAAP + code</span>
      </Foot>
    </div>
  );
}

function CloudScene() {
  return (
    <div className="v2-scene">
      <Bar label="Agentic Cloud Security · posture" />
      <div className="v2-scene__stage is-cloud">
        <div className="v2-cloudmap">
          <div className="v2-row is-hot is-pulse d2">
            <span>s3://billing-exports</span>
            <b>Public</b>
          </div>
          <div className="v2-row d3">
            <span>iam:role/deploy</span>
            <b>Excessive</b>
          </div>
          <div className="v2-row d1">
            <span>sg-web</span>
            <b className="is-quiet">Private</b>
          </div>
        </div>
        <div className="v2-weight d4">
          <p>Suggested weight</p>
          <strong>Critical</strong>
          <div className="v2-weight__bar" aria-hidden="true">
            <i />
          </div>
          <small className="d6">Hand to Resolve · confirm or override</small>
        </div>
      </div>
      <Foot>
        <span className="d5">weight suggestion → Resolve</span>
      </Foot>
    </div>
  );
}

function IngestScene() {
  return (
    <div className="v2-scene">
      <Bar label="Resolve · ingest" />
      <div className="v2-scene__stage is-ingest">
        <div className="v2-scene__col">
          <p>Athena</p>
          <span className="v2-chip d1">WAAP · SQLi</span>
          <span className="v2-chip d2">Code · reachable</span>
          <span className="v2-chip d3">DAST · Issues</span>
        </div>
        <div className="v2-scene__mid" aria-hidden="true">
          <span className="v2-scene__rail" />
          <span className="v2-scene__pkt is-slow" />
          <div className="v2-scene__core d5">
            <Icon name="git-merge" size={18} />
            <strong>Resolve</strong>
            <small>One intake</small>
          </div>
        </div>
        <div className="v2-scene__col">
          <p>Same finding</p>
          <span className="v2-chip d2">API · BOLA</span>
          <span className="v2-chip d3">Cloud · exposure</span>
          <span className="v2-chip d4">One queue</span>
        </div>
      </div>
      <Foot>
        <span className="d6">Athena agents · one intake</span>
      </Foot>
    </div>
  );
}

function CorrelateScene() {
  return (
    <div className="v2-scene">
      <Bar label="Resolve · correlate" />
      <div className="v2-scene__stage is-merge">
        <div className="v2-merge-stack" aria-hidden="true">
          <span className="v2-chip">WAAP · SQLi · /api/orders</span>
          <span className="v2-chip">SAST · CWE-89 · /api/orders</span>
          <span className="v2-chip">DAST · Issues · CVSS 9.8</span>
        </div>
        <div className="v2-merge-result">
          <div className="v2-merged">
            <strong>SQLi · /api/orders</strong>
            <small>WAAP + code + DAST · one finding</small>
            <div className="v2-merged__links" aria-hidden="true">
              <span>WAAP</span>
              <span>Code</span>
              <span>DAST</span>
            </div>
          </div>
        </div>
      </div>
      <Foot>
        <span className="d6">duplicates dropped · context kept</span>
      </Foot>
    </div>
  );
}

function WeightScene() {
  return (
    <div className="v2-scene">
      <Bar label="Resolve · asset weight" />
      <div className="v2-scene__stage is-weight">
        <div className="v2-merged d1">
          <strong>billing-exports</strong>
          <small>Public object storage · from cloud agent</small>
        </div>
        <div className="v2-weight-flow">
          <span className="v2-chip is-bad d2">Suggested · critical</span>
          <span className="v2-arrow d3" aria-hidden="true" />
          <span className="v2-chip is-pass d5">You confirmed · critical</span>
        </div>
      </div>
      <Foot>
        <span className="d6">human gate before ranking</span>
      </Foot>
    </div>
  );
}

function RankScene() {
  return (
    <div className="v2-scene">
      <Bar label="Resolve · ranked queue" />
      <div className="v2-scene__stage is-rank">
        <div className="v2-rank-factors d1" aria-hidden="true">
          <span>Exploitability</span>
          <span>Reachability</span>
          <span>Weight</span>
        </div>
        <div className="v2-rank-list">
          <div className="v2-row rank-a">
            <em>01</em>
            <span>SQLi · /api/orders</span>
            <b>Critical</b>
          </div>
          <div className="v2-row rank-b">
            <em>02</em>
            <span>Public bucket · billing-exports</span>
            <b>Critical</b>
          </div>
          <div className="v2-row rank-c">
            <em>03</em>
            <span>BOLA · /v2/users</span>
            <b className="is-high">High</b>
          </div>
        </div>
      </div>
      <Foot>
        <span className="d5">work order, not another inbox</span>
      </Foot>
    </div>
  );
}

function ApproveScene() {
  return (
    <div className="v2-scene">
      <Bar label="Resolve · approval" />
      <div className="v2-scene__stage is-approve">
        <div className="v2-merged d1">
          <strong>SQLi · /api/orders</strong>
          <small>Context from WAAP, Code, DAST, Cloud</small>
        </div>
        <div className="v2-approve">
          <span className="v2-chip d2">Waiting for a person</span>
          <span className="v2-arrow d3" aria-hidden="true" />
          <span className="v2-chip is-pass d5">Approved · retest armed</span>
        </div>
        <div className="v2-retest d6" aria-hidden="true">
          <i />
          <span>Agents retest until risk is gone</span>
        </div>
      </div>
      <Foot>
        <span className="d6">nothing ships without approval</span>
      </Foot>
    </div>
  );
}

export function HubStage({
  variant,
}: {
  variant: "athena" | "resolve";
}) {
  const scenes = variant === "athena" ? athenaScenes : resolveScenes;
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const scene = scenes[index];

  useEffect(() => {
    const pick = () => {
      const hash = window.location.hash.replace("#", "");
      const match = scenes.findIndex((item) => item.anchor === hash || item.id === hash);
      if (match >= 0) setIndex(match);
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, [scenes]);

  useEffect(() => {
    if (held) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % scenes.length);
    }, DWELL_MS);
    return () => window.clearInterval(timer);
  }, [held, scenes.length]);

  return (
    <div
      className={`v2-stage${held ? " is-held" : ""}`}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocusCapture={() => setHeld(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHeld(false);
      }}
    >
      <div
        className="v2-stage__tabs"
        role="tablist"
        aria-label={variant === "athena" ? "Athena modules" : "Resolve workflow"}
        id={variant === "resolve" ? "capabilities" : undefined}
      >
        {scenes.map((item, itemIndex) => {
          const selected = itemIndex === index;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={item.anchor ?? item.id}
              aria-selected={selected}
              className={selected ? "is-on" : undefined}
              onClick={() => {
                setHeld(true);
                setIndex(itemIndex);
              }}
            >
              <Icon name={item.icon} size={15} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
      <div className="v2-stage__body">
        <div className="v2-stage__copy" role="tabpanel">
          <p className="v2-eyebrow">{scene.kicker}</p>
          <h3>{scene.title}</h3>
          <p>{scene.body}</p>
          <ul>
            {scene.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          {scene.href ? (
            <Link href={scene.href}>
              {scene.cta}
              <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          ) : null}
        </div>
        <div className="v2-stage__canvas" key={scene.id}>
          <SceneView id={scene.id} />
        </div>
      </div>
    </div>
  );
}
