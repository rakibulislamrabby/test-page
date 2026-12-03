import { products } from "@/content/products-data";
import { absoluteUrl, athenaProductPath, resolveProductPath, siteConfig } from "./site";

export function buildLlmsTxt(extended = false): string {
  const productLines = products
    .map(
      (product) =>
        `- [${product.name}](${absoluteUrl(`/products/${product.slug}`)}): ${product.tagline}`,
    )
    .join("\n");

  const core = `# ${siteConfig.productName} by ${siteConfig.name}

> ${siteConfig.description}

${siteConfig.tagline}

## Primary pages
- [Home](${absoluteUrl("/")}): AppSec Suite overview, agent workflows, and product story
- [Athena](${absoluteUrl(athenaProductPath)}): Agentic modules for WAF, code, DAST, API, and cloud, sharing one context
- [Axiler Resolve](${absoluteUrl(resolveProductPath)}): Triage layer that correlates Athena and third-party findings into one ranked queue
- [Products](${absoluteUrl("/feature")}): Athena agentic modules and Axiler Resolve
- [Solutions](${absoluteUrl("/solutions")}): Use cases for cross-context triage, correlation, and prioritization
- [Platform features](${absoluteUrl("/feature")}): Full AppSec capability map
- [Book a demo](${absoluteUrl("/book-a-call")}): Schedule a live demo

## Agentic modules
${productLines}

## Company
- [About Axiler](${absoluteUrl("/company")}): Team and mission
- [Press kit](${absoluteUrl("/company/press-kit")}): Press coverage and boilerplate
- [GovWare 2026 session](${absoluteUrl("/events/govware-2026")}): Beyond Human Speed talk, 14 Oct 2026, and Booth J37
- [Blog](${absoluteUrl("/blog")}): Product updates and AppSec research
- [Reports](${absoluteUrl("/reports")}): Guides, benchmarks, and field notes. Each report page collects a name and email before download.

## Legal
- [Privacy policy](${absoluteUrl("/privacy-policy")})
- [Terms of service](${absoluteUrl("/terms-condition")})

## Optional
- [Sitemap](${absoluteUrl("/sitemap.xml")})
- [Extended LLM context](${absoluteUrl("/llms-full.txt")})
`;

  if (!extended) {
    return `${core.trim()}\n`;
  }

  const productDetails = products
    .map(
      (product) =>
        `### ${product.name}\n${product.description}\nURL: ${absoluteUrl(`/products/${product.slug}`)}`,
    )
    .join("\n\n");

  return `${core}

## Extended product context

${productDetails}

## Contact
- Email: ${siteConfig.email}
- Demo: ${absoluteUrl("/book-a-call")}
`.trim();
}
