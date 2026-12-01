/**
 * Main Athena products — meaning-first strips for hub pages.
 */

export type AthenaModule = {
  id: string;
  label: string;
  icon: string;
  href: string;
  kicker: string;
  title: string;
  solution: string;
  outcomes: string[];
  visual: "waap" | "code" | "dast" | "cloud";
  image?: string;
  imageAlt?: string;
};

export const athenaModules: AthenaModule[] = [
  {
    id: "waap",
    label: "WAAP",
    icon: "shield",
    href: "/products/agentic-waf",
    kicker: "Edge",
    title: "Stop the attack before it reaches the app",
    solution:
      "WAAP watches live traffic and every API route. A SQLi probe on /api/orders is blocked, then shared so code and DAST already know which path was hit.",
    outcomes: ["Live traffic", "API inventory", "Shared probe"],
    visual: "waap",
    image: "/assets/screenshot/waf.png",
    imageAlt:
      "Athena WAF dashboard with traffic scan, attack percentage, rule and ML detections, and blocked traffic",
  },
  {
    id: "code",
    label: "Agentic Code Analysis",
    icon: "code-2",
    href: "/products/agentic-code-analysis",
    kicker: "Repository",
    title: "Find the same flaw in the code you ship",
    solution:
      "Code analysis follows that probe into the repo — source, secrets, packages, infrastructure, mobile, and images — and marks the path as reachable for the other agents.",
    outcomes: ["Source & secrets", "Dependencies", "Reachable path"],
    visual: "code",
    image: "/assets/screenshot/sast-code-vuln-with-create-pr-fi.png",
    imageAlt:
      "Agentic Code Analysis dashboard showing a code vulnerability with create-PR fix workflow",
  },
  {
    id: "dast",
    label: "DAST",
    icon: "radar",
    href: "/products/agentic-dast",
    kicker: "Live app",
    title: "Prove the risk against the running system",
    solution:
      "DAST opens a host, replays the route, scores the finding by CVSS, and lets AXION draft the fix. That proof joins the WAAP and code context.",
    outcomes: ["Live proof", "CVSS triage", "AXION guidance"],
    visual: "dast",
    image: "/assets/screenshot/dast-issues.png",
    imageAlt:
      "Agentic DAST issues dashboard with severity breakdown across targets and endpoints",
  },
  {
    id: "cloud",
    label: "Cloud Security",
    icon: "cloud",
    href: "/products/agentic-cloud-security",
    kicker: "Posture",
    title: "Show how exposed the asset really is",
    solution:
      "Cloud Security checks IAM and public exposure, then suggests a weight. Resolve asks your team to confirm it before the queue is ranked.",
    outcomes: ["IAM review", "Public exposure", "Suggested weight"],
    visual: "cloud",
    // No product screenshot asset yet — falls back to the compact visual.
  },
];
