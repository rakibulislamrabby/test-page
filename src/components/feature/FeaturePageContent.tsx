import Link from "next/link";
import "./FeaturePageContent.css";
import { BookDemoCta } from "@/components/BookDemoCta";
import { Integrations } from "@/components/Integrations";
import { LucideIcon } from "@/components/LucideIcon";
import { HomeMetrics } from "./HomeMetrics";
import { products, SHOW_MCP_SECURITY } from "@/content/products-data";

const modules = [
  {
    num: "Module 01",
    slug: "agentic-code-analysis",
    title: "Agentic Code Analysis",
    highlight: "code flaws with reachability",
    highlightColor: "var(--sky)",
    description:
      "Scan source code, dependencies, infrastructure, Android packages, and container images. Share findings with DAST and WAF so every result carries source context the other agents can act on.",
    bullets: ["SAST", "SCA", "IaC", "APK", "Container image scanning"],
    panel: (
      <>
        <div style={{ fontSize: 11, color: "var(--text-3)", marginBottom: 14 }}>
          SAST · SCA · IaC · APK · Container image scanning
        </div>
        <div className="code-row">
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: "var(--red)", marginBottom: 3 }}>
              CRITICAL · SQLi
            </div>
            <div style={{ fontSize: 13, color: "var(--text-2)" }}>
              UserRepository.findByEmail() in <span className="kw">student.py</span>
            </div>
            <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 4 }}>
              Reachable · shared with WAF probe context
            </div>
          </div>
        </div>
        <div className="code-row">
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: "var(--amber)", marginBottom: 3 }}>
              HIGH · Secrets
            </div>
            <div style={{ fontSize: 13, color: "var(--text-2)" }}>
              API key in <span className="kw">config/settings.py</span>
            </div>
          </div>
        </div>
      </>
    ),
  },
  {
    num: "Module 02",
    slug: "agentic-dast",
    title: "Agentic DAST",
    highlight: "exploit proof in staging",
    highlightColor: "var(--green)",
    reverse: true,
    description:
      "Probe running apps with live scan terminals and an AI pentest assistant. Retest loops keep SAST, WAF, and Resolve aligned after every fix.",
    bullets: [
      "Live scan execution with real-time streaming",
      "Host and credential management",
      "AI DAST assistant for remediation guidance",
    ],
    panel: (
      <>
        <div style={{ fontSize: 11, color: "var(--text-3)", marginBottom: 14 }}>
          Live scan · staging environment
        </div>
        <div className="code-row">
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, color: "var(--text-2)" }}>
              <span className="kw">POST /api/login</span> · SQL injection confirmed
            </div>
            <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 3 }}>
              Exploit proof attached · retest queued for SAST path
            </div>
          </div>
          <span style={{ fontSize: 10, fontWeight: 700, color: "var(--red)", whiteSpace: "nowrap" }}>
            Critical
          </span>
        </div>
        <div className="code-row">
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, color: "var(--text-2)" }}>
              <span className="kw">GET /admin/users</span> · BOLA check passed
            </div>
          </div>
          <span style={{ fontSize: 10, fontWeight: 700, color: "var(--green)", whiteSpace: "nowrap" }}>
            Clear
          </span>
        </div>
      </>
    ),
  },
  {
    num: "Module 03",
    slug: "agentic-waf",
    title: "Agentic WAF",
    highlight: "live attack signals",
    highlightColor: "var(--sky)",
    description:
      "Monitor production traffic, block attacks in real time, and tell other agents what is being probed right now. AI rule generator, virtual patching, and investigations in one console.",
    bullets: [
      "ML and signature dual detection engines",
      "AI rule generator and virtual patching",
      "Investigations with Jira and Slack workflows",
    ],
    panel: (
      <>
        <div style={{ fontSize: 11, color: "var(--text-3)", marginBottom: 14 }}>
          Live traffic · last 60 min
        </div>
        <div className="code-row">
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, color: "var(--text-2)" }}>
              LFI probe on <span className="kw">/file-manager/ckeditor</span>
            </div>
            <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 3 }}>
              ML 87.2% · blocked 403 · Singapore
            </div>
          </div>
          <span style={{ fontSize: 10, fontWeight: 700, color: "var(--red)", whiteSpace: "nowrap" }}>
            Blocked
          </span>
        </div>
        <div className="code-row">
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, color: "var(--text-2)" }}>
              GPTBot crawl on <span className="kw">/pricing</span>
            </div>
          </div>
          <span style={{ fontSize: 10, fontWeight: 700, color: "var(--amber)", whiteSpace: "nowrap" }}>
            Blocked
          </span>
        </div>
      </>
    ),
  },
  {
    num: "Module 04",
    slug: "api-security",
    title: SHOW_MCP_SECURITY ? "API & MCP Security" : "API Security",
    highlight: "every endpoint mapped",
    highlightColor: "var(--amber)",
    reverse: true,
    description: SHOW_MCP_SECURITY
      ? "Discover shadow APIs and MCP tool calls, classify risk, and feed exposure context to SAST, DAST, and WAF. Automated test runs catch misconfigurations before production."
      : "Discover shadow APIs, classify risk, and feed exposure context to SAST, DAST, and WAF. Automated test runs catch misconfigurations before production.",
    bullets: SHOW_MCP_SECURITY
      ? [
          "API discovery and inventory",
          "MCP security coverage",
          "Automated API security test catalogue",
        ]
      : [
          "API discovery and inventory",
          "Shadow and zombie endpoint classification",
          "Automated API security test catalogue",
        ],
    panel: (
      <>
        <div style={{ fontSize: 11, color: "var(--text-3)", marginBottom: 14 }}>
          API inventory · 248 endpoints
        </div>
        <div className="code-row">
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, color: "var(--text-2)" }}>
              Shadow route <span className="kw">/api/internal/debug</span>
            </div>
            <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 3 }}>
              Unauthenticated · shared with DAST retest queue
            </div>
          </div>
        </div>
        {SHOW_MCP_SECURITY ? (
          <div className="code-row">
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, color: "var(--text-2)" }}>
                MCP tool <span className="kw">file_read</span> over-scoped
              </div>
            </div>
          </div>
        ) : (
          <div className="code-row">
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, color: "var(--text-2)" }}>
                Zombie route <span className="kw">/api/v1/legacy/users</span>
              </div>
            </div>
          </div>
        )}
      </>
    ),
  },
  {
    num: "Module 05",
    slug: "agentic-cloud-security",
    title: "Agentic Cloud Security",
    highlight: "posture with exposure context",
    highlightColor: "var(--navy-2)",
    description:
      "Scan IAM, storage, and network posture across clouds. Internet-facing misconfigs share context with SAST and WAF so Resolve can suggest weight your team verifies.",
    bullets: [
      "Multi-cloud CSPM-style posture checks",
      "IAM and public exposure detection",
      "Suggested weight verified, or set by your team",
    ],
    panel: (
      <>
        <div style={{ fontSize: 11, color: "var(--text-3)", marginBottom: 14 }}>
          Cloud posture · AWS account
        </div>
        <div className="code-row">
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, color: "var(--text-2)" }}>
              S3 bucket <span className="kw">prod-assets</span> publicly readable
            </div>
            <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 3 }}>
              Correlated with WAF traffic on same asset
            </div>
          </div>
        </div>
        <div className="code-row">
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, color: "var(--text-2)" }}>
              IAM role <span className="kw">deploy-bot</span> excessive permissions
            </div>
          </div>
        </div>
      </>
    ),
  },
];

export function FeaturePageContent() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container fade">
          <div style={{ marginBottom: 16 }} className="center">
            <span className="tag">Platform Features</span>
          </div>
          <h1 className="page-title">
            Five agentic modules.
            <br />
            One connected AppSec stack.
          </h1>
          <p className="page-sub">
            Athena&apos;s agentic WAF, SAST, DAST, API
            {SHOW_MCP_SECURITY ? " & MCP," : ","} and cloud security modules
            share context automatically. Axiler Resolve triages findings from every
            agent and third-party tool into one ranked queue.
          </p>
          <div
            style={{
              display: "flex",
              gap: 12,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <BookDemoCta variant="navy" showIcon />
            <Link href="/products/agentic-waf" className="btn btn-outline btn-lg">
              Explore the suite
              <LucideIcon name="arrow-right" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <HomeMetrics />

      <section className="layer-section">
        {modules.map((mod) => (
          <div
            key={mod.slug}
            className={`layer-block fade${mod.reverse ? " rev" : ""}`}
          >
            <div>
              <div className="layer-block-num">{mod.num}</div>
              <h2 className="layer-block-title">
                {mod.title}:{" "}
                <span style={{ color: mod.highlightColor }}>{mod.highlight}</span>
              </h2>
              <p className="layer-block-para">{mod.description}</p>
              {mod.bullets.map((bullet) => (
                <div key={bullet} className="lb-bullet">
                  <LucideIcon name="check-circle-2" size={16} className="lb-check" />
                  {bullet}
                </div>
              ))}
              <Link
                href={`/products/${mod.slug}`}
                className="feature-module-link"
                style={{ display: "inline-flex", marginTop: 18 }}
              >
                Explore {mod.title}
                <LucideIcon name="arrow-right" size={14} />
              </Link>
            </div>
            <div className="code-block">{mod.panel}</div>
          </div>
        ))}

        <div className="layer-block rev fade">
          <div>
            <div className="layer-block-num">Cross-context triage</div>
            <h2 className="layer-block-title">
              Axiler Resolve:{" "}
              <span style={{ color: "var(--navy-2)" }}>rank what matters</span>
            </h2>
            <p className="layer-block-para">
              Ingest findings from Athena agents and third-party scanners. Correlate
              across code, runtime, APIs, and cloud. Score by business context,
              exploitability, and live probes. Your team approves once, then fixes with
              full context.
            </p>
            <div className="lb-bullet">
              <LucideIcon name="check-circle-2" size={16} className="lb-check" />
              Third-party scanner ingestion and deduplication
            </div>
            <div className="lb-bullet">
              <LucideIcon name="check-circle-2" size={16} className="lb-check" />
              Human-in-the-loop approval before remediation ships
            </div>
            <div className="lb-bullet">
              <LucideIcon name="check-circle-2" size={16} className="lb-check" />
              Ranked queue with verified asset weight
            </div>
            <Link
              href="/solutions#resolve"
              className="feature-module-link"
              style={{ display: "inline-flex", marginTop: 18 }}
            >
              See how Resolve works
              <LucideIcon name="arrow-right" size={14} />
            </Link>
          </div>
          <div className="code-block">
            <div style={{ fontSize: 11, color: "var(--text-3)", marginBottom: 14 }}>
              Ranked queue · correlated finding
            </div>
            <div className="code-row">
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: "var(--red)", marginBottom: 3 }}>
                  #1 · SQL Injection
                </div>
                <div style={{ fontSize: 13, color: "var(--text-2)" }}>
                  SAST path + DAST exploit + WAF live probe
                </div>
                <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 4 }}>
                  Awaiting human approval
                </div>
              </div>
            </div>
            <div className="code-row">
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: "var(--amber)", marginBottom: 3 }}>
                  #2 · Public S3 bucket
                </div>
                <div style={{ fontSize: 13, color: "var(--text-2)" }}>
                  Cloud exposure · suggested weight verified
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-tint">
        <div className="section-inner fade center">
          <p className="overline center">AppSec Suite</p>
          <h2 className="section-title center">All modules at a glance</h2>
          <p className="section-sub center" style={{ marginBottom: 28 }}>
            Jump to any agentic module in the AppSec Suite.
          </p>
          <div className="feature-suite__links">
            {products.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="feature-suite-link"
              >
                {product.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Integrations />

      <section className="section">
        <div className="section-inner">
          <div className="cta-box fade">
            <div className="cta-grid-overlay" aria-hidden="true" />
            <div className="cta-glow" aria-hidden="true" />
            <h2 className="cta-title">
              See agentic modules
              <br />
              <span className="cta-title-em">working together</span>
            </h2>
            <p className="cta-sub">
              Book a live demo. We will show Athena agents sharing context and Resolve
              ranking what matters for your stack.
            </p>
            <div className="cta-actions">
              <BookDemoCta variant="white" showIcon />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
