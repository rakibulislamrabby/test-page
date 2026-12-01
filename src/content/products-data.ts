import { localize } from "@/content/i18n/localize";
import { overlaysFor } from "@/content/i18n/overlays";
import { routing, type Locale } from "@/i18n/routing";

export interface Product {
  slug: string;
  name: string;
  marketingName: string;
  tagline: string;
  description: string;
  capabilities: string[];
  cta: string;
  ctaHref: string;
  accent: "sky" | "navy" | "green" | "amber";
}

export interface SolutionGroup {
  id: string;
  title: string;
  items: { title: string; description: string }[];
}

export const platformBonus = [
  {
    name: "Athena",
    description:
      "Agentic modules where WAF, SAST, DAST, API, and cloud security agents live, share context, and act together",
  },
  {
    name: "Axiler Resolve",
    description:
      "Cross-context triage and prioritization layer. Ingests third-party tools, correlates findings, suggests asset weight from exposure context, and lets your team verify or override before ranking by business context, exploitability, and reachability",
  },
];

import { SHOW_MCP_SECURITY } from "./flags";

export { SHOW_MCP_SECURITY };

const MCP_PRODUCT_SLUG = "api-security";

const MCP_CAPABILITY_RE =
  /MCP|git push|tool calls|developer MCP|Approved MCP|gateway security for developer/i;

function withoutMcpProductCopy(product: Product): Product {
  if (SHOW_MCP_SECURITY || product.slug !== MCP_PRODUCT_SLUG) return product;
  return {
    ...product,
    name: "API Security",
    marketingName: "API Security",
    tagline: "Discover every API. Classify risk. Feed exposure downstream.",
    description:
      "API Security inventories shadow and zombie endpoints, runs tiered API tests from passive probes to BOLA, and shares exposure context with SAST, DAST, and WAF so shadow routes land in the same ranked queue.",
    capabilities: product.capabilities.filter((cap) => !MCP_CAPABILITY_RE.test(cap)),
  };
}

export const allProducts: Product[] = [
  {
    slug: "agentic-waf",
    name: "Agentic WAF",
    marketingName: "Agentic WAF",
    tagline: "Stop attacks before they reach your applications.",
    description:
      "Agentic WAF is your intelligent Web Application Firewall, built for modern apps, APIs, and multi-domain environments. Monitor traffic, block threats in real time, share probe context with other agents, and investigate incidents without leaving the platform.",
    capabilities: [
      "WAF dashboard with domain-level visibility",
      "Real-time logs and traffic reporting",
      "Incident investigations with threat intelligence (VirusTotal, Shodan, AbuseIPDB, AlienVault, HoneyDB)",
      "AI rule generator: talk to the WAF in plain language and deploy custom rules from the conversation",
      "Virtual patching for rapid zero-day response",
      "Bypass log analysis and automated code patching",
      "Advanced access control (IP, path, geo, user-agent blocking & whitelisting)",
      "DoS protection and rate limiting",
      "Crawler & bot detection",
      "Domain management and SSL refresh",
      "ML engine sensitivity controls",
      "Jira & Slack workflow integrations",
    ],
    cta: "Protect your web apps",
    ctaHref: "/book-a-call",
    accent: "sky",
  },
  {
    slug: "agentic-code-analysis",
    name: "Agentic Code Analysis",
    marketingName: "Agentic Code Analysis",
    tagline: "Find vulnerabilities in code, before attackers do.",
    description:
      "Agentic Code Analysis scans source code, dependencies, infrastructure as code, Android packages, and container images, then shares reachability with the rest of the agent stack.",
    capabilities: [
      "SAST",
      "SCA",
      "IaC",
      "APK",
      "Container image scanning",
    ],
    cta: "Secure your codebase",
    ctaHref: "/book-a-call",
    accent: "navy",
  },
  {
    slug: "agentic-dast",
    name: "Agentic DAST",
    marketingName: "Agentic DAST",
    tagline: "Test apps and systems like an attacker, safely and continuously.",
    description:
      "Agentic DAST delivers dynamic application and OS security testing with live scan terminals, host management, and the AXION AI assistant. Triage findings by CVSS, export audit-ready reports, and retest in sync with SAST and WAF agents.",
    capabilities: [
      "DAST dashboard and vulnerability overview",
      "Host & credential management",
      "Live scan execution with real-time streaming",
      "Application and OS dynamic security testing",
      "Scan termination and session control",
      "Issues and findings reports with CVSS scoring and PDF export",
      "AI DAST assistant (AXION) for remediation guidance",
      "Conversation history for pentest workflows",
    ],
    cta: "Run live security tests",
    ctaHref: "/book-a-call",
    accent: "green",
  },
  {
    slug: "api-security",
    name: "API & MCP Security",
    marketingName: "API & MCP Security",
    tagline: "Discover every API. Govern every MCP server. Block risky dev actions.",
    description:
      "API & MCP Security inventories shadow and zombie endpoints, runs tiered API tests from passive probes to BOLA, and enforces gateway-level MCP policy for developer tools like Cursor. Only approved MCP servers are allowed, with monitoring and blocks on malicious push, pull, and tool activity.",
    capabilities: [
      "API discovery and host collections",
      "Shadow, zombie, and sensitive endpoint classification",
      "Tiered security testing (passive, auth, BOLA)",
      "Automated API scan runs with issue tracking",
      "MCP gateway security for developer IDEs",
      "Approved MCP server allow-listing",
      "Block malicious git push, pull, and tool calls",
      "Real-time monitoring of developer MCP sessions",
    ],
    cta: "Harden your APIs",
    ctaHref: "/book-a-call",
    accent: "amber",
  },
  {
    slug: "agentic-cloud-security",
    name: "Agentic Cloud Security",
    marketingName: "Agentic Cloud Security",
    tagline: "Secure cloud posture before misconfigurations become breaches.",
    description:
      "Agentic Cloud Security scans cloud environments, IAM policies, and infrastructure posture. Findings share exposure context with SAST, WAF, and Resolve so a public bucket or overly permissive role ranks with the same urgency as a code flaw.",
    capabilities: [
      "Multi-cloud asset inventory and posture dashboard",
      "IAM misconfiguration and excessive permission detection",
      "Public exposure and misconfigured storage alerts",
      "CSPM-style policy checks across AWS, Azure, and GCP",
      "Shares cloud context with SAST, DAST, and WAF agents",
      "Suggested asset weight verified in Resolve, with manual override when needed",
      "Drift detection on security groups and network policies",
      "Compliance mapping for cloud security frameworks",
    ],
    cta: "Secure your cloud estate",
    ctaHref: "/book-a-call",
    accent: "navy",
  },
];

/** Public product list — same products/layout; MCP wording muted when flag is false. */
export const products: Product[] = allProducts.map(withoutMcpProductCopy);

export const solutionGroups: SolutionGroup[] = [
  {
    id: "resolve",
    title: "Axiler Resolve (Triage)",
    items: [
      {
        title: "Third-party scanner ingestion",
        description:
          "Connect Snyk, Semgrep, Checkmarx, and 30+ tools without rip-and-replace",
      },
      {
        title: "Cross-tool correlation",
        description:
          "Merge Athena agent output with external findings into one correlated view",
      },
      {
        title: "Asset weight verification",
        description:
          "Resolve suggests weight from exposure context. Your team confirms it is legit or sets their own.",
      },
      {
        title: "Context-aware prioritization",
        description:
          "Rank by exploitability, reachability, verified asset weight, and business impact",
      },
      {
        title: "Human-in-the-loop approval",
        description:
          "Route shared context through approval before fixes ship to production",
      },
    ],
  },
  {
    id: "athena",
    title: "Athena (Agentic Modules)",
    items: [
      {
        title: "Agentic WAF",
        description: "Runtime protection that shares live probes with other agents",
      },
      {
        title: "Agentic Code Analysis",
        description:
          "SAST, SCA, IaC, APK, and container image scanning",
      },
      {
        title: "Agentic DAST",
        description:
          "Dynamic app and OS testing with exploit proof, CVSS triage, and AXION AI guidance",
      },
      {
        title: SHOW_MCP_SECURITY ? "API & MCP Security" : "API Security",
        description: SHOW_MCP_SECURITY
          ? "API discovery, tiered testing, and MCP gateway controls for developer tools"
          : "API discovery, tiered testing, and exposure context for the agent stack",
      },
      {
        title: "Agentic Cloud Security",
        description: "CSPM-style posture scans that share exposure context across agents",
      },
      {
        title: "Shared agent context",
        description: "Modules communicate in real time instead of operating in silos",
      },
    ],
  },
  {
    id: "runtime",
    title: "Runtime & Edge Protection",
    items: [
      {
        title: "Web Application Firewall (WAF)",
        description:
          "Block OWASP Top 10 and custom attack patterns at the edge",
      },
      {
        title: "DoS & Rate Limiting",
        description: "Protect apps from traffic floods and abuse",
      },
      {
        title: "Bot & Crawler Management",
        description: "Separate good bots from malicious automation",
      },
      {
        title: "Advanced Access Control",
        description: "IP, geo, path, directory, and user-agent policies",
      },
      {
        title: "Domain & SSL Management",
        description: "Multi-domain WAF operations from one console",
      },
    ],
  },
  {
    id: "threat",
    title: "Threat Detection & Response",
    items: [
      {
        title: "Security Log Analytics",
        description: "Centralized WAF logs with export and reporting",
      },
      {
        title: "Incident Investigation",
        description: "Case management, assignment, and status workflows",
      },
      {
        title: "Threat Intelligence Enrichment",
        description: "IP reputation and host intelligence from leading feeds",
      },
      {
        title: "Alerting & Integrations",
        description: "Jira ticketing and Slack notifications",
      },
      {
        title: "AI rule generator",
        description:
          "Talk to the WAF in plain language and deploy custom rules from the conversation",
      },
    ],
  },
  {
    id: "vuln",
    title: "Vulnerability Management",
    items: [
      {
        title: "Virtual Patching",
        description: "Mitigate zero-days without waiting for code releases",
      },
      {
        title: "Bypass Log Analysis",
        description: "Detect rule bypass attempts from live traffic",
      },
      {
        title: "Code Patching",
        description: "AI-suggested fixes and automated PR creation",
      },
      {
        title: "Unified Findings Dashboard",
        description: "Cross-product vulnerability visibility",
      },
    ],
  },
  {
    id: "devsecops",
    title: "Shift-Left / DevSecOps",
    items: [
      {
        title: "Static Code Review (SAST)",
        description: "Security issues in source code before merge",
      },
      {
        title: "Secrets Scanning",
        description: "Exposed credentials, tokens, and API keys in repos",
      },
      {
        title: "Dependency & CVE Scanning",
        description: "Open-source package vulnerability management",
      },
      {
        title: "IaC Security",
        description: "Misconfigurations in Terraform, CloudFormation, and similar",
      },
      {
        title: "SBOM & Supply Chain Security",
        description: "Software bill of materials and dependency risk",
      },
      {
        title: "Compliance Mapping",
        description: "Align findings to regulatory and industry frameworks",
      },
      {
        title: "Developer Workflow Integration",
        description: "Scan from IDE extensions and CI pipelines",
      },
    ],
  },
  {
    id: "dynamic",
    title: "Dynamic & Offensive Security",
    items: [
      {
        title: "Dynamic Application Testing (DAST)",
        description: "Live scans against running applications",
      },
      {
        title: "Host & Credential Management",
        description: "Organize scan targets across environments",
      },
      {
        title: "Live Penetration Workflows",
        description: "Streaming scan terminals for real-time testing",
      },
      {
        title: "AI Penetration Assistant",
        description: "Guided remediation from DAST findings",
      },
      {
        title: "Vulnerability Reporting",
        description: "Prioritized issues with severity and evidence",
      },
    ],
  },
  {
    id: "api",
    title: "API Security",
    items: [
      {
        title: "API Discovery & Shadow API Detection",
        description: "Find undocumented and forgotten endpoints",
      },
      {
        title: "API Risk Classification",
        description: "Sensitive data, auth gaps, and exposure scoring",
      },
      {
        title: "API Security Testing",
        description: "Automated test runs against your API catalogue",
      },
      {
        title: "API Issue Management",
        description: "Track and remediate API-specific vulnerabilities",
      },
    ],
  },
  {
    id: "platform",
    title: "Platform & Governance",
    items: [
      {
        title: "Unified Security Dashboard",
        description: "Global overview across WAF, AppSec, DAST, and API",
      },
      {
        title: "Role-Based Access Control",
        description: "Granular permissions per module and team",
      },
      {
        title: "User & Invitation Management",
        description: "Onboard teams with role-based access",
      },
      {
        title: "Audit Logs & API Keys",
        description: "Enterprise governance and integration security",
      },
      {
        title: "AI Security Copilot (Chat with Athena)",
        description: "Natural-language help across the platform",
      },
      {
        title: "Multi-tenant Organization Management",
        description: "Platform admin and org onboarding",
      },
    ],
  },
];

export const navSolutionLinks = [
  { label: "Runtime Protection", href: "/solutions#runtime", id: "runtime" },
  { label: "Threat Investigation", href: "/solutions#threat", id: "threat" },
  { label: "DevSecOps & Shift-Left", href: "/solutions#devsecops", id: "devsecops" },
  { label: "Supply Chain Security", href: "/solutions#devsecops", id: "devsecops" },
  { label: "Dynamic Testing", href: "/solutions#dynamic", id: "dynamic" },
  { label: "API Security Posture", href: "/solutions#api", id: "api" },
  { label: "Compliance & Governance", href: "/solutions#platform", id: "platform" },
  { label: "AI-Powered Security Ops", href: "/solutions#platform", id: "platform" },
];

export function getProduct(slug: string, locale: Locale = routing.defaultLocale): Product | undefined {
  const product = products.find((p) => p.slug === slug);
  if (!product) return undefined;
  return localize(product, locale, overlaysFor((o) => o.products?.products[slug]));
}

export function getProducts(locale: Locale = routing.defaultLocale): Product[] {
  return products.map((product) => getProduct(product.slug, locale)!);
}
