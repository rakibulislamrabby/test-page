import { agenticCloudSecurityLanding } from "./agentic-cloud-security";
import { apiMcpSecurityLanding } from "./api-mcp-security";
import { agenticDastLanding } from "./agentic-dast";
import { agenticSastLanding } from "./agentic-code-analysis";
import { agenticWafLanding } from "./agentic-waf";
import { SHOW_MCP_SECURITY } from "@/content/products-data";
import { localize } from "@/content/i18n/localize";
import { overlaysFor } from "@/content/i18n/overlays";
import { routing, type Locale } from "@/i18n/routing";
import { productFlows, type ProductFlows } from "./flows";
import type { ProductLandingContent } from "./types";

/** Same landing layout; MCP gateway section and copy muted when flag is false. */
function apiSecurityLanding(): ProductLandingContent {
  if (SHOW_MCP_SECURITY) return apiMcpSecurityLanding;

  return {
    ...apiMcpSecurityLanding,
    heroTitle: "API Security,",
    heroDescription:
      "Discover shadow and zombie APIs, run tiered security tests from passive probes to BOLA, and share exposure context with SAST, DAST, and WAF before misconfigurations reach production.",
    heroNote: "API discovery · Tiered scanning · Shadow & zombie APIs",
    featuresIntroTitle: "API visibility that shares exposure downstream",
    ctaSubtext:
      "See API discovery and automated security testing in a demo tailored to your API surface and engineering workflow.",
    pills: apiMcpSecurityLanding.pills.filter(
      (pill) => !/MCP|Approved servers/i.test(pill.label),
    ),
    highlightSection: undefined,
    threatsEyebrow: "API coverage",
    threatsTitle: "Secure APIs before exposure spreads",
    threats: apiMcpSecurityLanding.threats.filter(
      (threat) => !/MCP|Malicious dev/i.test(threat.title),
    ),
    suiteTitle: "API Security is one agent in a connected stack",
    suiteDescription:
      "API Security shares exposure context with Agentic Code Analysis, WAF, DAST, and Cloud Security. Axiler Resolve ranks what matters. Your team approves once, then fixes with full context.",
  };
}

const landingBySlug: Record<string, ProductLandingContent> = {
  "agentic-waf": agenticWafLanding,
  "agentic-code-analysis": agenticSastLanding,
  "agentic-dast": agenticDastLanding,
  "api-security": apiSecurityLanding(),
  "agentic-cloud-security": agenticCloudSecurityLanding,
};

export function getProductLanding(
  slug: string,
  locale: Locale = routing.defaultLocale,
): ProductLandingContent | undefined {
  const landing = landingBySlug[slug];
  if (!landing) return undefined;
  return localize(landing, locale, overlaysFor((o) => o.products?.landing[slug]));
}

export function getProductFlows(
  slug: string,
  locale: Locale = routing.defaultLocale,
): ProductFlows | undefined {
  const flows = productFlows[slug];
  if (!flows) return undefined;
  return localize(flows, locale, overlaysFor((o) => o.products?.flows[slug]));
}

export type {
  ProductLandingContent,
  ProductLandingSastCorrelation,
  ProductLandingCrawlerProtection,
  ProductLandingHighlightSection,
} from "./types";
