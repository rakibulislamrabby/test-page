import type { LucideIcon } from "lucide-react";
import {
  Sparkles,
  Blocks,
  Building2,
  CalendarDays,
  Cloud,
  Code2,
  Container,
  // Cpu,
  EyeOff,
  FileBarChart,
  FileDown,
  FileText,
  Globe,
  GitMerge,
  LayoutDashboard,
  Megaphone,
  Network,
  Newspaper,
  Package,
  Plug,
  Radar,
  RefreshCw,
  Scale,
  Shield,
  ShieldCheck,
  Smartphone,
  Target,
  UserCheck,
  Users,
  Wifi,
} from "lucide-react";
import { athenaProductPath, resolveProductPath } from "@/lib/site";
import { products, SHOW_MCP_SECURITY } from "./products-data";

export type NavMegaSectionId = "athena" | "resolve" | "company";

export interface NavMenuItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
  /** When set, clicking the item downloads the linked file. */
  download?: string | boolean;
}

export interface NavMenuColumn {
  title: string;
  subtitle?: string;
  href?: string;
  titleIcon?: LucideIcon;
  items: NavMenuItem[];
}

const athenaAiSlugs = new Set([
  "agentic-waf",
  "agentic-code-analysis",
  "agentic-dast",
  "api-security",
]);

export interface NavMegaMenuSection {
  id: NavMegaSectionId;
  label: string;
  subtitle: string;
  href: string;
  icon?: LucideIcon;
  columns: NavMenuColumn[];
}

export interface NavMegaMenu {
  id: "products" | "solutions" | "company";
  label: string;
  featured: {
    title: string;
    subtitle: string;
    href: string;
    cta: string;
  };
  sections: NavMegaMenuSection[];
  footer: {
    text: string;
    href: string;
    cta: string;
  };
}

const OS_PATCH_PDF = "/assets/Axiler%20OS%20Patch.pdf";

const productNavItems: Record<
  string,
  {
    label: string;
    icon: LucideIcon;
    hash?: string;
    href?: string;
    download?: string | boolean;
  }[]
> = {
  "agentic-waf": [
    { label: "Live traffic monitoring", icon: Radar, hash: "log-report" },
    { label: "Virtual Patching", icon: ShieldCheck, hash: "virtual-patching" },
    { label: "Threat intel investigations", icon: Shield, hash: "investigations" },
    { label: "AI rule generator", icon: Sparkles, hash: "ai-rule-generator" },
  ],
  "agentic-code-analysis": [
    { label: "SAST", icon: Code2, hash: "sast" },
    { label: "SCA", icon: Package, hash: "sca" },
    { label: "IaC", icon: Blocks, hash: "iac" },
    { label: "APK", icon: Smartphone, hash: "apk" },
    { label: "Container image scanning", icon: Container, hash: "container-image-scanning" },
  ],
  "agentic-dast": [
    { label: "Issues triage by CVSS", icon: Target, hash: "issues" },
    { label: "Vulnerability reports", icon: FileText, hash: "vulnerability-reports" },
    { label: "AXION AI assistant", icon: Sparkles, hash: "ai-assistant" },
    {
      label: "OS Patch Management",
      icon: FileDown,
      href: OS_PATCH_PDF,
      download: "Axiler OS Patch.pdf",
    },
  ],
  "api-security": [
    { label: "API discovery", icon: Wifi, hash: "api-discovery" },
    { label: "Tiered API scanning", icon: Target, hash: "security-testing" },
    // MCP: muted while SHOW_MCP_SECURITY is false
    ...(SHOW_MCP_SECURITY
      ? ([{ label: "MCP gateway", icon: ShieldCheck, hash: "mcp-gateway" }] as const)
      : []),
    { label: "Shadow & zombie APIs", icon: EyeOff, hash: "api-discovery" },
  ],
  "agentic-cloud-security": [
    { label: "Posture dashboard", icon: Cloud, hash: "posture-dashboard" },
    { label: "IAM review", icon: ShieldCheck, hash: "iam-review" },
    { label: "Public exposure", icon: Globe, hash: "public-exposure" },
    { label: "Resolve weight", icon: Scale, hash: "resolve-weight" },
  ],
};

const athenaProductColumns: NavMenuColumn[] = products.map((product) => ({
  title: product.name,
  subtitle: "Agentic module",
  href: `/products/${product.slug}`,
  titleIcon: athenaAiSlugs.has(product.slug) ? Sparkles : undefined,
  items: (productNavItems[product.slug] ?? []).map((item) => ({
    label: item.label,
    href:
      item.href ??
      (item.hash
        ? `/products/${product.slug}#${item.hash}`
        : `/products/${product.slug}`),
    icon: item.icon,
    download: item.download,
  })),
}));

const resolveProductColumns: NavMenuColumn[] = [
  {
    title: "Ingest & correlate",
    subtitle: "ASPM triage",
    href: `${resolveProductPath}#resolve`,
    items: [
      { label: "Finding intake", href: `${resolveProductPath}#scanner-ingestion`, icon: Plug },
      { label: "Cross-tool correlation", href: `${resolveProductPath}#correlation`, icon: GitMerge },
      { label: "Asset weight verification", href: `${resolveProductPath}#asset-weight`, icon: Radar },
    ],
  },
  {
    title: "Prioritize",
    subtitle: "Context-aware ranking",
    href: `${resolveProductPath}#prioritization`,
    items: [
      { label: "Business context scoring", href: `${resolveProductPath}#prioritization`, icon: Scale },
      { label: "Exploitability & reachability", href: `${resolveProductPath}#prioritization`, icon: Target },
      { label: "Ranked remediation queue", href: `${resolveProductPath}#prioritization`, icon: LayoutDashboard },
    ],
  },
  {
    title: "Workflow",
    subtitle: "Human approval",
    href: `${resolveProductPath}#platform`,
    items: [
      { label: "Human-in-the-loop approval", href: `${resolveProductPath}#human-approval`, icon: UserCheck },
      { label: "Agent coordination", href: `${resolveProductPath}#platform`, icon: Network },
      { label: "Unified findings dashboard", href: `${resolveProductPath}#capabilities`, icon: LayoutDashboard },
    ],
  },
];

const resolveSolutionPath = "/solutions/axiler-resolve";

const athenaSolutionColumns: NavMenuColumn[] = [
  {
    title: "Runtime & code",
    href: "/solutions/agentic-waf",
    items: [
      { label: "Agentic WAF", href: "/solutions/agentic-waf", icon: Sparkles },
      { label: "Agentic Code Analysis", href: "/solutions/agentic-code-analysis", icon: Sparkles },
      { label: "Agentic DAST", href: "/solutions/agentic-dast", icon: Sparkles },
    ],
  },
  {
    title: "Exposure",
    href: "/solutions/api-security",
    items: [
      {
        label: SHOW_MCP_SECURITY ? "API & MCP security" : "API security",
        href: "/solutions/api-security",
        icon: Sparkles,
      },
      { label: "Agentic cloud security", href: "/solutions/agentic-cloud-security", icon: Cloud },
      { label: "Axiler Resolve", href: resolveSolutionPath, icon: GitMerge },
    ],
  },
];

const resolveSolutionColumns: NavMenuColumn[] = [
  {
    title: "Cross-context triage",
    href: `${resolveSolutionPath}#capabilities`,
    items: [
      { label: "Finding correlation", href: `${resolveSolutionPath}#correlation`, icon: GitMerge },
      { label: "Third-party ingestion", href: `${resolveSolutionPath}#ingestion`, icon: Plug },
      { label: "Asset weight verification", href: `${resolveSolutionPath}#asset-weight`, icon: Radar },
    ],
  },
  {
    title: "Prioritization",
    href: `${resolveSolutionPath}#capabilities`,
    items: [
      { label: "Context-aware prioritization", href: `${resolveSolutionPath}#prioritization`, icon: Scale },
      { label: "Human-in-the-loop approval", href: `${resolveSolutionPath}#human-approval`, icon: UserCheck },
      { label: "Ranked remediation queue", href: `${resolveSolutionPath}#ranked-queue`, icon: LayoutDashboard },
    ],
  },
];

export const productsMenu: NavMegaMenu = {
  id: "products",
  label: "Products",
  featured: {
    title: "AppSec Suite",
    subtitle: "Athena agents + Axiler Resolve triage",
    href: "/solutions",
    cta: "Explore the suite",
  },
  sections: [
    {
      id: "athena",
      label: "Athena",
      subtitle: "Agentic modules",
      href: athenaProductPath,
      columns: athenaProductColumns,
    },
    {
      id: "resolve",
      label: "Axiler Resolve",
      subtitle: "Triage & prioritization",
      href: resolveProductPath,
      columns: resolveProductColumns,
    },
  ],
  footer: {
    text: "Axiler Resolve triages findings from Athena agents into one ranked queue.",
    href: resolveProductPath,
    cta: "See how Resolve works",
  },
};

export const solutionsMenu: NavMegaMenu = {
  id: "solutions",
  label: "Solutions",
  featured: {
    title: "AppSec Suite",
    subtitle: "Athena runs the agents. Resolve prioritizes what matters.",
    href: "/solutions",
    cta: "View all solutions",
  },
  sections: [
    {
      id: "athena",
      label: "Athena",
      subtitle: "Agentic modules",
      href: "/solutions/agentic-waf",
      columns: athenaSolutionColumns,
    },
    {
      id: "resolve",
      label: "Axiler Resolve",
      subtitle: "Triage & prioritization",
      href: resolveSolutionPath,
      columns: resolveSolutionColumns,
    },
  ],
  footer: {
    text: "From agentic modules to cross-context triage and ranked remediation.",
    href: "/book-a-call",
    cta: "Book a demo",
  },
};

export const companyMenu: NavMegaMenu = {
  id: "company",
  label: "Company",
  featured: {
    title: "Reports",
    subtitle: "Guides, benchmarks, and field notes",
    href: "/reports",
    cta: "Open the library",
  },
  sections: [
    {
      id: "company",
      label: "Company",
      subtitle: "People and writing",
      href: "/company",
      icon: Building2,
      columns: [
        {
          title: "Axiler",
          subtitle: "Who we are",
          href: "/company",
          items: [
            { label: "Team", href: "/company", icon: Users },
            { label: "GovWare 2026", href: "/events/govware-2026", icon: CalendarDays },
          ],
        },
        {
          title: "Writing",
          subtitle: "From the team",
          href: "/blog",
          items: [
            { label: "Blog", href: "/blog", icon: Newspaper },
            { label: "Reports", href: "/reports", icon: FileBarChart },
            { label: "Press kit", href: "/company/press-kit", icon: Megaphone },
          ],
        },
      ],
    },
  ],
  footer: {
    text: "Guides and benchmarks from the team that builds Athena.",
    href: "/reports",
    cta: "Browse reports",
  },
};

export const navMegaMenus = [productsMenu, solutionsMenu, companyMenu];
