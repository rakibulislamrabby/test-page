import type { ProductLandingContent } from "./types";

export const apiMcpSecurityLanding: ProductLandingContent = {
  heroEyebrow: "API exposure · Agentic module",
  heroTitle: "API & MCP Security,",
  heroHighlight: "inventory, test, and govern",
  heroDescription:
    "Discover shadow and zombie APIs, run tiered security tests from passive probes to BOLA, and govern developer MCP access with gateway-level controls. Block malicious git push, pull, and tool actions before they leave the IDE.",
  heroImage: "/assets/screenshot/api-security-discovery-shadow-zombie-api.png",
  heroImageAlt:
    "API Security discovery dashboard with collections, sensitive endpoints, shadow APIs, and zombie API tabs across inventoried hosts",
  heroNote: "API discovery · Tiered scanning · MCP gateway · Approved servers only",
  featuresIntroTitle: "API visibility and MCP governance that shares exposure downstream",
  ctaSubtext:
    "See API discovery, automated security testing, and developer MCP gateway controls in a demo tailored to your API surface and engineering workflow.",
  pills: [
    { label: "Shadow & zombie APIs", icon: "search" },
    { label: "Tiered API scanning", icon: "target" },
    { label: "MCP gateway", icon: "shield-check" },
    { label: "Approved servers only", icon: "lock" },
  ],
  features: [
    {
      eyebrow: "API discovery",
      anchor: "api-discovery",
      title: "Inventory every endpoint, including shadow and zombie APIs",
      description:
        "Discovery groups routes by host, classifies sensitive parameters, and surfaces APIs you forgot were still live. Switch between collections, sensitive, shadow, and zombie views without exporting to a spreadsheet.",
      bullets: [
        "Collections grouped by host with risk score and traffic",
        "Shadow APIs for undocumented or unexpected routes",
        "Zombie APIs for deprecated endpoints still receiving calls",
      ],
      image: "/assets/screenshot/api-security-discovery-shadow-zombie-api.png",
      imageAlt:
        "API discovery view with collections, sensitive, shadow APIs, and zombie API tabs plus host inventory table",
    },
    {
      eyebrow: "Security testing",
      anchor: "security-testing",
      title: "Run tiered API scans from passive probes to BOLA",
      description:
        "Security Testing runs a catalogue of checks across Tier 0 passive probes, Tier 1 authenticated routes, and Tier 2 BOLA and mass-assignment tests. Review run history, live results, and issue counts per target.",
      bullets: [
        "Tier 0 passive header, method, and path probes",
        "Tier 1 auth-token tests via login flow",
        "Tier 2 BOLA and mass-assignment with dual identities",
      ],
      image: "/assets/screenshot/api-security-api-scanning-bola-test-and-many-more.png",
      imageAlt:
        "API security testing dashboard with Tier 0, Tier 1, and Tier 2 BOLA scan tiers, run history, and live results",
      reverse: true,
    },
  ],
  highlightSection: {
    anchor: "mcp-gateway",
    eyebrow: "MCP gateway security",
    title: "Gateway-level protection for developers using AI coding tools",
    description:
      "Axiler sits between your developers and the MCP servers they use in tools like Cursor. Only approved MCP servers are allowed. Push, pull, and tool calls that look malicious or policy-breaking are blocked and logged before they reach your repos or production systems.",
    badge: "Approved MCP servers only",
    bullets: [
      "Allow-list MCP servers your security team approves",
      "Block suspicious git push, pull, and code exfiltration attempts",
      "Monitor developer sessions and tool usage in real time",
    ],
    image: "/assets/screenshot/api-security-api-scanning-bola-test-and-many-more.png",
    imageAlt:
      "API and MCP security controls for monitoring developer tool activity and blocking unauthorized actions",
    tags: [
      {
        label: "Governed actions",
        items: ["Git push", "Git pull", "MCP tool calls", "Cursor sessions"],
      },
      {
        label: "Policy",
        items: ["Approved servers", "Block malicious", "Audit logs"],
      },
    ],
  },
  threatsEyebrow: "API & MCP coverage",
  threatsTitle: "Secure APIs and developer toolchains before exposure spreads",
  threats: [
    {
      title: "Shadow APIs",
      description:
        "Find undocumented routes before attackers map them first.",
      icon: "eye-off",
    },
    {
      title: "Broken object access",
      description:
        "Run BOLA and mass-assignment tests with separate user identities.",
      icon: "users",
    },
    {
      title: "Sensitive data exposure",
      description:
        "Flag endpoints and parameters that carry credentials or PII.",
      icon: "database",
    },
    {
      title: "Auth and tiered testing",
      description:
        "Move from passive probes to authenticated API abuse scenarios.",
      icon: "key-round",
    },
    {
      title: "MCP server governance",
      description:
        "Restrict developers to approved MCP servers with gateway enforcement.",
      icon: "cpu",
    },
    {
      title: "Malicious dev actions",
      description:
        "Block illegal or risky push, pull, and tool activity from AI IDEs.",
      icon: "shield-ban",
    },
  ],
  suiteEyebrow: "AppSec Suite",
  suiteTitle: "API & MCP Security is one agent in a connected stack",
  suiteDescription:
    "API & MCP Security shares exposure context with Agentic Code Analysis, WAF, DAST, and Cloud Security. Axiler Resolve ranks what matters. Your team approves once, then fixes with full context.",
};
