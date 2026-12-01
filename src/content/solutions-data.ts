import type { Product } from "./products-data";
import { SHOW_MCP_SECURITY, solutionGroups } from "./products-data";
import { localize } from "@/content/i18n/localize";
import { overlaysFor } from "@/content/i18n/overlays";
import { routing, type Locale } from "@/i18n/routing";

export const solutionsMeta = {
  title: "Solutions",
  description:
    "Athena agentic modules detect risk across code, runtime, apps, OS, APIs, and cloud. Axiler Resolve correlates findings from 30+ tools and ranks what your team should fix first.",
  layout: "main" as const,
  activeLink: "solutions" as const,
};

export type SolutionCapability = {
  icon: string;
  title: string;
  description: string;
};

const resolveGroup = solutionGroups.find((group) => group.id === "resolve");

const resolveIcons = ["plug", "git-merge", "scale", "target", "user-check"];

export const resolveCapabilities: SolutionCapability[] = (
  resolveGroup?.items ?? []
).map((item, index) => ({
  icon: resolveIcons[index] ?? "check-circle-2",
  title: item.title,
  description: item.description,
}));

export const workflowSteps = [
  {
    num: "01",
    title: "Connect",
    description:
      "Connect Athena agentic modules or your existing scanners. Bring their findings into Resolve without replacing your tools.",
  },
  {
    num: "02",
    title: "Agents sync",
    description:
      "SAST, DAST, WAF, API, and cloud agents share context in real time on the same finding.",
  },
  {
    num: "03",
    title: "Approve and rank",
    description:
      "Resolve correlates everything, verifies asset weight, and builds one ranked queue.",
  },
  {
    num: "04",
    title: "Remediate",
    description:
      "Route fixes with full cross-module context. Agents retest until the risk is gone.",
  },
];

export const athenaModuleGroups: {
  title: string;
  description: string;
  slugs: Product["slug"][];
}[] = [
  {
    title: "Runtime & code",
    description:
      "Shift-left code review, dynamic app and OS testing, and live WAF protection that share context downstream.",
    slugs: ["agentic-code-analysis", "agentic-dast", "agentic-waf"],
  },
  {
    title: "Exposure",
    description:
      SHOW_MCP_SECURITY
        ? "API, MCP, and cloud posture visibility that feeds the same ranked queue as your code and runtime agents."
        : "API and cloud posture visibility that feeds the same ranked queue as your code and runtime agents.",
    slugs: ["api-security", "agentic-cloud-security"],
  },
];

export function getResolveCapabilities(locale: Locale = routing.defaultLocale) {
  return localize(resolveCapabilities, locale, overlaysFor((o) => o.resolve?.resolveCapabilities));
}

export function getWorkflowSteps(locale: Locale = routing.defaultLocale) {
  return localize(workflowSteps, locale, overlaysFor((o) => o.resolve?.workflowSteps));
}

export function getAthenaModuleGroups(locale: Locale = routing.defaultLocale) {
  return localize(athenaModuleGroups, locale, overlaysFor((o) => o.resolve?.athenaModuleGroups));
}
