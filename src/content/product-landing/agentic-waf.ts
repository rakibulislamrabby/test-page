import type { ProductLandingContent } from "./types";

export const agenticWafLanding: ProductLandingContent = {
  heroEyebrow: "Runtime protection · Agentic module",
  heroTitle: "Agentic WAF,",
  heroHighlight: "built for live traffic",
  heroDescription:
    "Monitor production traffic, block attacks in real time, generate WAF rules from conversation, and share live probe context with SAST, DAST, and Resolve automatically.",
  heroImage: "/assets/screenshot/waf.png",
  heroImageAlt:
    "Axiler Agentic WAF dashboard showing traffic scan, attack percentage, ML and rule engine detection, and blocked traffic over time",
  pills: [
    { label: "Live traffic monitoring", icon: "activity" },
    { label: "AI rule generator", icon: "sparkles" },
    { label: "Virtual patching", icon: "shield-check" },
    { label: "Multi-domain WAF", icon: "globe" },
  ],
  stats: [
    { value: "ML + rules", label: "Dual detection engines" },
    { value: "5+", label: "Threat intel sources" },
    { value: "Real time", label: "Logs and investigations" },
    { value: "Agent sync", label: "Shared probe context" },
  ],
  features: [
    {
      eyebrow: "Log report",
      anchor: "log-report",
      title: "Every request, inspectable down to the probe",
      description:
        "Filter attack traffic by type, country, and status. Open any row to inspect HTTP details, ML confidence, client origin, and matched attack classification without leaving the WAF console.",
      bullets: [
        "Attack type and country breakdowns",
        "Request log with attack, status, and path",
        "Request inspection with ML confidence and client context",
      ],
      image: "/assets/screenshot/waf-log.png",
      imageAlt:
        "WAF log report with attack type breakdown, request logs, and request inspection panel showing LFI detection and ML confidence",
    },
    {
      eyebrow: "Investigations",
      anchor: "investigations",
      title: "Triage incidents with context your team can act on",
      description:
        "Work from a prioritized queue with severity, status, and event counts. Assign owners, review attack timelines, pull threat intel, and push to Jira or Slack from the same investigation view.",
      bullets: [
        "Triage queue with severity and status filters",
        "Incident detail, assignment, and attack timeline",
        "Jira tickets, Slack alerts, and downloadable reports",
      ],
      image: "/assets/screenshot/waf-investigation.png",
      imageAlt:
        "WAF investigations view with triage queue, incident detail, Jira and Slack actions, and attack timeline",
      reverse: true,
    },
    {
      eyebrow: "AI rule generator",
      anchor: "ai-rule-generator",
      title: "Talk to your WAF. Deploy rules from the conversation.",
      description:
        "Describe what you want to block in plain language. The AI rule generator turns intent into deployable WAF policy without hand-writing rules or guessing syntax.",
      bullets: [
        "Natural-language rule creation",
        "Review and deploy from one workflow",
        "Faster response when routes are under probe",
      ],
      reverse: false,
      visual: "ai-chat",
    },
    {
      eyebrow: "Virtual patching",
      anchor: "virtual-patching",
      title: "Block zero-days at the edge while engineering ships the fix",
      description:
        "When a new exploit hits production, deploy a virtual patch on the WAF in minutes. Traffic stays protected at the edge while your team validates and merges the permanent code fix.",
      bullets: [
        "Rapid edge mitigation without waiting on deploy cycles",
        "Scoped rules tied to the vulnerable route or parameter",
        "Coordinate with investigations and AI rule generator",
      ],
      visual: "virtual-patch",
      reverse: true,
    },
    {
      eyebrow: "Agentic context",
      anchor: "agentic-context",
      title: "Live probes become shared context for every agent",
      description:
        "When WAF sees an attack on a route, DAST knows where to retest, Resolve knows what to rank, and the rest of the suite acts on the same signal, not a disconnected block list.",
      bullets: [
        "Probe context shared across the AppSec Suite",
        "Correlated findings in Axiler Resolve",
        "Human approval before ranked remediation",
      ],
      reverse: false,
      visual: "agent-sync",
    },
  ],
  sastCorrelation: {
    anchor: "sast-correlation",
    eyebrow: "WAF + SAST correlation",
    title: "Correlate live probes to code fixes and remediate on both ends",
    description:
      "Connect Agentic WAF with Agentic Code Analysis and a runtime probe becomes a code-level investigation. Block the attack at the edge, trace it to the files that matter, review the AI-generated fix, and open a PR without losing the production context that started the work.",
    requirement: "Available only when Agentic Code Analysis is connected to your WAF workspace.",
    wafEnd: {
      title: "Runtime remediation",
      description:
        "Virtual patches and generated WAF rules protect the vulnerable route while engineering reviews the fix. Traffic stays blocked at the edge from the moment the probe is confirmed.",
    },
    sastEnd: {
      title: "Code remediation",
      description:
        "Agentic Code Analysis maps the attack parameter to relevant source files, surfaces vulnerable vs fixed code, and lets you create a PR from the same correlated workflow.",
    },
    steps: [
      {
        title: "Map the probe to source files",
        description:
          "A SQL injection hit on /vulnerabilities/sqli is traced through your repo. The relation map highlights sqli, dao, services, and utils, the paths Agentic Code Analysis should prioritize.",
        image: {
          title: "Code analysis",
          src: "/assets/screenshot/waf-rule-gen.png",
          alt:
            "Code analysis results showing vulnerable and fixed SQL injection code with Create PR action",
          width: 3024,
          height: 1890,
        },
      },
      {
        title: "Review the fix and deploy to code",
        description:
          "See vulnerable and patched code side by side, validate business impact, then create a pull request. The WAF probe that triggered the work stays linked through the entire review.",
        image: {
          title: "Relation map",
          src: "/assets/screenshot/waf-sast-correlation.png",
          alt:
            "Generated rules relation map linking a SQL injection WAF probe to relevant source files in the codebase",
          width: 3024,
          height: 1786,
        },
      },
    ],
    ctaLabel: "Explore Agentic Code Analysis",
    ctaHref: "/products/agentic-code-analysis",
  },
  agentGate: {
    anchor: "ai-browser-agents",
    eyebrow: "AI browser agents",
    title: "Who is visiting, and should they get in?",
    description:
      "An AI browser agent can open a site and act on someone’s behalf. Athena Agentic WAF detects the agent and can stop it with 403 before the request reaches the application.",
    agentName: "AI browser agent",
    agentLine: "Sure, I’ll open it in my browser now.",
    product: "Athena WAF",
    code: "403",
    status: "AI agent detected",
    gateDetail: "Blocked before the application",
    appName: "Application",
    appDetail: "The request never arrives",
    also: "The same block applies to other agents, including Dot",
    decision: "Some agents will be welcome. Others will not. The people running the application decide.",
  },
  crawlerProtection: {
    anchor: "crawler-protection",
    eyebrow: "Crawler & bot detection",
    title: "Block AI crawlers from scraping your content",
    description:
      "Stop GPTBot, ClaudeBot, and other AI training crawlers from harvesting your pages while still allowing search engines and monitoring bots you trust. Agentic WAF classifies automation at the edge so content stays yours.",
    bullets: [
      "Block known AI scraper user-agents and suspicious crawl patterns",
      "Allow legitimate search and uptime bots with fine-grained rules",
      "Log blocked crawler traffic alongside other WAF events",
    ],
    blocked: ["GPTBot", "ClaudeBot", "CCBot", "Bytespider", "Amazonbot"],
    allowed: ["Googlebot", "Bingbot", "Uptime monitors"],
  },
  threatsEyebrow: "Runtime coverage",
  threatsTitle: "Block OWASP-style attacks on autopilot",
  threats: [
    {
      title: "Injection and abuse",
      description:
        "Stop SQL injection, XSS, and command-style payloads before they reach your apps and APIs.",
      icon: "bug",
    },
    {
      title: "DoS and rate limiting",
      description:
        "Protect endpoints from floods, brute force, and abusive traffic patterns with configurable limits.",
      icon: "gauge",
    },
    {
      title: "Bots and crawlers",
      description:
        "Separate malicious automation from legitimate crawlers with bot management controls.",
      icon: "bot",
    },
    {
      title: "Access control",
      description:
        "Block or allow by IP, path, geo, user-agent, and directory with advanced access policies.",
      icon: "lock",
    },
    {
      title: "Virtual patching",
      description:
        "Mitigate zero-days at the edge while engineering ships the code fix.",
      icon: "shield",
    },
    {
      title: "Domain and SSL ops",
      description:
        "Manage multiple domains, certificates, and SSL refresh from the same WAF console.",
      icon: "globe",
    },
  ],
  suiteEyebrow: "AppSec Suite",
  suiteTitle: "WAF is one agent in a connected stack",
  suiteDescription:
    "Agentic WAF shares live attack signals with Agentic Code Analysis, DAST, API Security, and Cloud Security. Axiler Resolve ranks what matters. Your team approves once, then fixes with full context.",
};
