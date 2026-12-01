import { localize } from "@/content/i18n/localize";
import { overlaysFor } from "@/content/i18n/overlays";
import { routing, type Locale } from "@/i18n/routing";
import type { FlowSpec } from "./product-landing/flows";
import { productFlows } from "./product-landing/flows";
import { SHOW_MCP_SECURITY } from "./products-data";

export type SolutionSlug =
  | "agentic-waf"
  | "agentic-code-analysis"
  | "agentic-dast"
  | "api-security"
  | "agentic-cloud-security"
  | "axiler-resolve";

interface IconText {
  icon: string;
  title: string;
  text: string;
}

export interface SolutionPage {
  slug: SolutionSlug;
  name: string;
  category: "Runtime & code" | "Exposure" | "Triage";
  tagline: string;
  title: string;
  titleAccent: string;
  sub: string;
  pills: string[];
  without: string[];
  with: string[];
  challenges: IconText[];
  steps: { title: string; text: string; tag: string }[];
  flow: FlowSpec;
  capabilities: (IconText & { id?: string })[];
  roles: IconText[];
  product: { label: string; href: string };
}

const apiName = SHOW_MCP_SECURITY ? "API & MCP Security" : "API Security";

export const solutionPages: SolutionPage[] = [
  {
    slug: "agentic-waf",
    name: "Agentic WAF",
    category: "Runtime & code",
    tagline: "Stop attacks before they reach your applications.",
    title: "Stop attacks",
    titleAccent: "before they reach your apps.",
    sub: "Agentic WAF watches live traffic, investigates suspicious requests, and writes new rules with you, so your team blocks real attacks without drowning in alerts.",
    pills: ["Live traffic monitoring", "Virtual patching", "AI rule generator"],
    without: [
      "Static rules miss new attack patterns",
      "Every blocked request lands on an analyst",
      "Zero-days wait for the next code release",
    ],
    with: [
      "Agents triage live traffic in context",
      "Investigations arrive enriched with threat intel",
      "Virtual patches shield known CVEs right away",
    ],
    challenges: [
      {
        icon: "radar",
        title: "Attacks change faster than rules",
        text: "Signature-based WAFs block yesterday's payloads and let new variants straight through.",
      },
      {
        icon: "bell-ring",
        title: "Alert fatigue buries real threats",
        text: "Thousands of blocked requests a day, and no clear view of which ones actually matter.",
      },
      {
        icon: "clock",
        title: "Patches lag behind disclosure",
        text: "A critical CVE is public long before the code fix reaches production.",
      },
    ],
    steps: [
      {
        title: "Monitor",
        text: "Every request is inspected and logged with attack type, origin, and target.",
        tag: "Live traffic",
      },
      {
        title: "Investigate",
        text: "Suspicious activity becomes a case, enriched with IP reputation and host intelligence.",
        tag: "Threat intel",
      },
      {
        title: "Respond",
        text: "Block, rate-limit, or deploy a virtual patch. Describe a new rule in plain language and review it first.",
        tag: "Rule generator",
      },
      {
        title: "Share",
        text: "Blocked attacks and bypass attempts flow to SAST, DAST, and Resolve as shared context.",
        tag: "Shared context",
      },
    ],
    flow: productFlows["agentic-waf"].hero,
    capabilities: [
      { icon: "shield", title: "OWASP Top 10 protection", text: "Block common and custom attack patterns at the edge." },
      { icon: "gauge", title: "DoS & rate limiting", text: "Protect apps from traffic floods and abuse." },
      { icon: "bot", title: "Bot & crawler management", text: "Separate good bots from malicious automation." },
      { icon: "shield-check", title: "Virtual patching", text: "Mitigate zero-days without waiting for a release." },
      { icon: "search", title: "Threat intel investigations", text: "Cases enriched with IP reputation and host data." },
      { icon: "sparkles", title: "AI rule generator", text: "Talk to the WAF and deploy rules from the conversation." },
    ],
    roles: [
      { icon: "activity", title: "SOC & incident response", text: "Enriched cases, live logs, and Jira or Slack alerts for every incident." },
      { icon: "shield-half", title: "AppSec teams", text: "See which code-level weaknesses attackers are actually probing." },
      { icon: "globe", title: "Platform teams", text: "Run multi-domain WAF and SSL from one console." },
    ],
    product: { label: "Explore Agentic WAF", href: "/products/agentic-waf" },
  },
  {
    slug: "agentic-code-analysis",
    name: "Agentic Code Analysis",
    category: "Runtime & code",
    tagline: "Find vulnerabilities in code, before attackers do.",
    title: "Find vulnerabilities in code",
    titleAccent: "before they ship.",
    sub: "Agentic Code Analysis reviews source code, dependencies, infrastructure, Android packages, and container images before code reaches production.",
    pills: ["SAST", "SCA", "IaC", "APK", "Container image scanning"],
    without: [
      "Security review happens after release",
      "Leaked tokens stay valid until someone notices",
      "Findings arrive without a fix",
    ],
    with: [
      "Every change reviewed in context",
      "Exposed secrets flagged and revoked",
      "Fix pull requests ready to merge",
    ],
    challenges: [
      {
        icon: "git-pull-request",
        title: "Reviews can't keep up with commits",
        text: "Security teams can't manually review every change across every repository.",
      },
      {
        icon: "key-round",
        title: "Secrets slip into repositories",
        text: "API keys and tokens get committed, copied between projects, and forgotten.",
      },
      {
        icon: "package",
        title: "Dependencies carry hidden risk",
        text: "Open-source packages bring known CVEs into your software supply chain.",
      },
    ],
    steps: [
      { title: "Scan", text: "Code is scanned from IDE extensions and CI pipelines on every change.", tag: "IDE + CI" },
      { title: "Analyze", text: "Agents review SAST, SCA, IaC, APK, and container image findings in one pass.", tag: "Five scan types" },
      { title: "Fix", text: "A suggested fix is written and opened as a pull request for review.", tag: "Create PR" },
      { title: "Verify", text: "Merged fixes are re-scanned, and remaining risk flows to Resolve.", tag: "Shared context" },
    ],
    flow: productFlows["agentic-code-analysis"].hero,
    capabilities: [
      { icon: "code-2", title: "SAST", text: "Review source code findings before merge." },
      { icon: "package", title: "SCA", text: "Inspect vulnerable packages and dependencies." },
      { icon: "file-code", title: "IaC", text: "Scan infrastructure as code for misconfigurations." },
      { icon: "smartphone", title: "APK", text: "Scan Android application packages." },
      { icon: "container", title: "Container image scanning", text: "Scan container images for known risks." },
    ],
    roles: [
      { icon: "git-branch", title: "DevSecOps & engineering", text: "Findings inside the IDE and CI, with the fix attached." },
      { icon: "shield-half", title: "AppSec teams", text: "One view of code risk across every repository." },
      { icon: "landmark", title: "CISO & GRC", text: "Code findings mapped to the frameworks you report on." },
    ],
    product: { label: "Explore Agentic Code Analysis", href: "/products/agentic-code-analysis" },
  },
  {
    slug: "agentic-dast",
    name: "Agentic DAST",
    category: "Runtime & code",
    tagline: "Test apps and systems like an attacker, safely and continuously.",
    title: "Test like an attacker,",
    titleAccent: "safely and continuously.",
    sub: "Agentic DAST scans running apps and hosts on your schedule, triages issues by CVSS with evidence, and guides your team through every fix.",
    pills: ["Issues triage by CVSS", "Vulnerability reports", "AI assistant"],
    without: [
      "Pentests happen once a year",
      "Reports arrive as static PDFs",
      "Findings lack proof of exploitability",
    ],
    with: [
      "Scans run continuously against live targets",
      "Issues ranked by CVSS with evidence",
      "An AI assistant guides each fix",
    ],
    challenges: [
      {
        icon: "calendar-x",
        title: "Point-in-time tests go stale",
        text: "Annual pentests leave months of blind spots between one report and the next.",
      },
      {
        icon: "megaphone",
        title: "Scanners flood teams with noise",
        text: "Unverified results bury the issues that are actually exploitable.",
      },
      {
        icon: "server",
        title: "Hosts drift out of patch",
        text: "OS and service vulnerabilities pile up between maintenance windows.",
      },
    ],
    steps: [
      { title: "Target", text: "Organize hosts and credentials across every environment you test.", tag: "Hosts" },
      { title: "Scan", text: "Live scans run against running applications with streaming output.", tag: "Live terminal" },
      { title: "Triage", text: "Issues are ranked by CVSS and arrive with request and response evidence.", tag: "CVSS triage" },
      { title: "Remediate", text: "The AI assistant suggests the fix, and a retest confirms it is closed.", tag: "AXION assistant" },
    ],
    flow: productFlows["agentic-dast"].hero,
    capabilities: [
      { icon: "radar", title: "Dynamic application testing", text: "Live scans against running applications." },
      { icon: "server", title: "Host & credential management", text: "Organize scan targets across environments." },
      { icon: "terminal", title: "Live penetration workflows", text: "Streaming scan terminals for real-time testing." },
      { icon: "sparkles", title: "AI penetration assistant", text: "Guided remediation from DAST findings." },
      { icon: "file-text", title: "Vulnerability reporting", text: "Prioritized issues with severity and evidence." },
      { icon: "file-down", title: "OS patch management", text: "Patch guidance for host-level vulnerabilities." },
    ],
    roles: [
      { icon: "crosshair", title: "Security testing teams", text: "Continuous coverage between manual engagements." },
      { icon: "shield-half", title: "AppSec teams", text: "Exploitable issues with evidence, ranked by severity." },
      { icon: "server-cog", title: "IT & infrastructure", text: "Host and OS vulnerabilities with patch guidance." },
    ],
    product: { label: "Explore Agentic DAST", href: "/products/agentic-dast" },
  },
  {
    slug: "api-security",
    name: apiName,
    category: "Exposure",
    tagline: "Discover every API. Classify risk. Feed exposure downstream.",
    title: "Discover every API,",
    titleAccent: "then test it by risk.",
    sub: `${apiName} finds the endpoints you know about and the ones you don't, classifies their risk, and tests them in tiers so exposure feeds straight into your ranked queue.`,
    pills: ["API discovery", "Tiered API scanning", "Shadow & zombie APIs"],
    without: [
      "Undocumented endpoints nobody owns",
      "Every API tested the same way, or not at all",
      "API risk tracked in spreadsheets",
    ],
    with: [
      "Shadow and zombie APIs discovered",
      "Testing depth matched to each risk tier",
      "API issues in the same ranked queue",
    ],
    challenges: [
      {
        icon: "eye-off",
        title: "You can't protect what you can't see",
        text: "Shadow and forgotten endpoints stay live long after anyone remembers them.",
      },
      {
        icon: "file-lock",
        title: "Sensitive data hides in plain sight",
        text: "Endpoints expose personal data and weak authentication without anyone noticing.",
      },
      {
        icon: "rocket",
        title: "Testing doesn't scale with releases",
        text: "Manual API tests can't keep pace with weekly deployments.",
      },
    ],
    steps: [
      { title: "Discover", text: "Endpoints are found from live traffic and specs, including shadow APIs.", tag: "API discovery" },
      { title: "Classify", text: "Each API is scored for sensitive data, auth gaps, and exposure.", tag: "Risk tiers" },
      { title: "Test", text: "Automated tests run at a depth that matches each risk tier.", tag: "Tiered scanning" },
      { title: "Track", text: "API issues are managed to closure and shared with WAF and Resolve.", tag: "Shared context" },
    ],
    flow: productFlows["api-security"].hero,
    capabilities: [
      { icon: "wifi", title: "API discovery", text: "Find undocumented and forgotten endpoints." },
      { icon: "eye-off", title: "Shadow & zombie APIs", text: "Surface endpoints that should no longer be live." },
      { icon: "gauge", title: "API risk classification", text: "Sensitive data, auth gaps, and exposure scoring." },
      { icon: "target", title: "Tiered security testing", text: "Automated test runs against your API catalogue." },
      { icon: "list-checks", title: "API issue management", text: "Track and remediate API-specific vulnerabilities." },
      { icon: "boxes", title: "Shared exposure context", text: "API risk feeds WAF rules and Resolve ranking." },
    ],
    roles: [
      { icon: "shield-half", title: "AppSec teams", text: "A risk-ranked view of every API you expose." },
      { icon: "git-branch", title: "DevSecOps & engineering", text: "API tests that keep pace with every release." },
      { icon: "network", title: "Platform teams", text: "A live catalogue of endpoints and their owners." },
    ],
    product: { label: `Explore ${apiName}`, href: "/products/api-security" },
  },
  {
    slug: "agentic-cloud-security",
    name: "Agentic Cloud Security",
    category: "Exposure",
    tagline: "Secure cloud posture before misconfigurations become breaches.",
    title: "Close cloud misconfigurations",
    titleAccent: "before they become breaches.",
    sub: "Agentic Cloud Security tracks posture across your accounts, reviews IAM for risky access, and finds public exposure, weighted by what each asset is worth.",
    pills: ["Posture dashboard", "IAM review", "Public exposure"],
    without: [
      "Drift goes unnoticed between audits",
      "Over-privileged identities pile up",
      "Every misconfiguration looks equally urgent",
    ],
    with: [
      "Posture tracked across accounts",
      "IAM reviewed for risky access",
      "Exposure ranked by asset weight",
    ],
    challenges: [
      {
        icon: "cloud-cog",
        title: "Cloud changes every day",
        text: "New resources and policy edits create exposure faster than manual reviews catch it.",
      },
      {
        icon: "user-cog",
        title: "Identity is the new perimeter",
        text: "Over-privileged roles turn small mistakes into serious incidents.",
      },
      {
        icon: "scale",
        title: "Findings lack business context",
        text: "A public bucket of marketing assets is not the same as one holding customer data.",
      },
    ],
    steps: [
      { title: "Connect", text: "Bring your cloud accounts into one posture dashboard.", tag: "Posture" },
      { title: "Assess", text: "Agents check services for misconfigurations and drift.", tag: "Misconfigurations" },
      { title: "Review", text: "IAM is reviewed for risky access and public exposure is flagged.", tag: "IAM review" },
      { title: "Weigh", text: "Asset weight goes to Resolve so cloud risk ranks next to code and runtime.", tag: "Resolve weight" },
    ],
    flow: productFlows["agentic-cloud-security"].hero,
    capabilities: [
      { icon: "layout-dashboard", title: "Posture dashboard", text: "Cloud posture across accounts in one view." },
      { icon: "shield-check", title: "IAM review", text: "Find over-privileged identities and risky access." },
      { icon: "globe", title: "Public exposure", text: "Resources reachable from the internet, flagged." },
      { icon: "scale", title: "Resolve weight", text: "Asset value feeds the ranked remediation queue." },
    ],
    roles: [
      { icon: "cloud", title: "Platform & cloud teams", text: "Posture, IAM, and exposure in one place." },
      { icon: "shield-half", title: "AppSec teams", text: "Cloud context next to code and runtime findings." },
      { icon: "landmark", title: "CISO & GRC", text: "A clear view of cloud risk for every review." },
    ],
    product: { label: "Explore Cloud Security", href: "/products/agentic-cloud-security" },
  },
  {
    slug: "axiler-resolve",
    name: "Axiler Resolve",
    category: "Triage",
    tagline: "One ranked queue across Athena and the scanners you already own.",
    title: "One ranked queue",
    titleAccent: "across every scanner.",
    sub: "Axiler Resolve ingests findings from Athena and the tools you already own, merges duplicates, verifies asset weight with your team, and ranks what to fix first.",
    pills: ["Third-party ingestion", "Cross-tool correlation", "Human approval"],
    without: [
      "Findings scattered across separate tools",
      "The same issue reported again and again",
      "Priority set by severity alone",
    ],
    with: [
      "Athena and third-party findings in one place",
      "Duplicates merged into one finding",
      "Ranked by exploitability and asset weight",
    ],
    challenges: [
      {
        icon: "layers",
        title: "Too many tools, no single view",
        text: "Each scanner has its own console, format, and backlog.",
      },
      {
        icon: "gauge",
        title: "Severity is not priority",
        text: "A critical CVE on an unused service matters less than a medium one on your payments API.",
      },
      {
        icon: "user-check",
        title: "Automation without sign-off",
        text: "Teams won't trust fixes that reach production without a human review.",
      },
    ],
    steps: [
      { title: "Ingest", text: "Athena agents and third-party scanners send findings into Resolve.", tag: "Snyk · Semgrep · more" },
      { title: "Correlate", text: "Matching findings from different tools merge into one record.", tag: "Correlation" },
      { title: "Weigh & rank", text: "Resolve suggests asset weight, your team confirms it, and the queue is ranked.", tag: "Asset weight" },
      { title: "Approve", text: "Fixes route with full context and ship only after human approval.", tag: "Human in the loop" },
    ],
    flow: {
      layout: "fork",
      nodes: [
        { label: "Scanners", icon: "plug" },
        { label: "Resolve", icon: "git-merge" },
        { label: "Ranked queue", icon: "list-ordered" },
        { label: "Asset weight", icon: "scale" },
        { label: "Human approval", icon: "user-check" },
      ],
    },
    capabilities: [
      { id: "ingestion", icon: "plug", title: "Third-party ingestion", text: "Connect Snyk, Semgrep, and the tools you already own." },
      { id: "correlation", icon: "git-merge", title: "Cross-tool correlation", text: "Merge agent output and external findings into one view." },
      { id: "asset-weight", icon: "radar", title: "Asset weight verification", text: "Resolve suggests weight, your team confirms it." },
      { id: "prioritization", icon: "scale", title: "Context-aware prioritization", text: "Rank by exploitability, reachability, and impact." },
      { id: "human-approval", icon: "user-check", title: "Human-in-the-loop approval", text: "Fixes ship only after your team approves them." },
      { id: "ranked-queue", icon: "list-ordered", title: "Ranked remediation queue", text: "One queue your whole team works from." },
    ],
    roles: [
      { icon: "shield-half", title: "AppSec teams", text: "One queue instead of a console per scanner." },
      { icon: "landmark", title: "CISO & GRC", text: "Risk ranked by what matters to the business." },
      { icon: "git-branch", title: "Engineering leads", text: "Fixes arrive with context and a clear owner." },
    ],
    product: { label: "Explore Axiler Resolve", href: "/products/axiler-resolve" },
  },
];

export function getSolutionPage(slug: string, locale: Locale = routing.defaultLocale) {
  const page = solutionPages.find((item) => item.slug === slug);
  if (!page) return undefined;
  return localize(page, locale, overlaysFor((o) => o.solutions?.pages[slug]));
}

export function getSolutionPages(locale: Locale = routing.defaultLocale): SolutionPage[] {
  return solutionPages.map((page) => getSolutionPage(page.slug, locale)!);
}
