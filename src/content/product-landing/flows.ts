/** Isometric flow diagrams for product pages (Figma: "Hero · …" / "Flow · …" frames). */

export type FlowLayout = "fork" | "branch" | "loop" | "lanes";

export interface FlowNode {
  label: string;
  /** lucide icon name (kebab-case) */
  icon: string;
}

export interface FlowSpec {
  /**
   * fork: source → primary → target, primary also feeds two lower nodes (5 nodes)
   * branch: four-step row, a second row branches down from step two (6 nodes)
   * loop: three-step row that wraps back along the bottom (5 nodes)
   * lanes: two parallel three-step rows (6 nodes)
   */
  layout: FlowLayout;
  nodes: readonly FlowNode[];
  /** loop only: last node feeds back into the primary step */
  closed?: boolean;
  /** lanes only: label above each row */
  lanes?: readonly string[];
}

export interface ProductFlows {
  hero: FlowSpec;
  /** keyed by feature anchor */
  features: Record<string, FlowSpec>;
}

export const productFlows: Record<string, ProductFlows> = {
  "agentic-waf": {
    hero: {
      layout: "fork",
      nodes: [
        { label: "Traffic", icon: "globe" },
        { label: "WAF", icon: "shield-check" },
        { label: "App", icon: "app-window" },
        { label: "Blocked", icon: "shield-ban" },
        { label: "Shared context", icon: "boxes" },
      ],
    },
    features: {
      "log-report": {
        layout: "fork",
        nodes: [
          { label: "Live requests", icon: "activity" },
          { label: "Log report", icon: "scroll-text" },
          { label: "Request detail", icon: "search" },
          { label: "Attack type", icon: "crosshair" },
          { label: "Country", icon: "map-pin" },
        ],
      },
      investigations: {
        layout: "branch",
        nodes: [
          { label: "Alert", icon: "bell" },
          { label: "Triage queue", icon: "list-checks" },
          { label: "Assign owner", icon: "user-check" },
          { label: "Jira · Slack", icon: "send" },
          { label: "Threat intel", icon: "radar" },
          { label: "Report", icon: "file-text" },
        ],
      },
      "ai-rule-generator": {
        layout: "branch",
        nodes: [
          { label: "Prompt", icon: "message-square" },
          { label: "AI rule", icon: "sparkles" },
          { label: "Review", icon: "eye" },
          { label: "Deploy", icon: "rocket" },
          { label: "Scope", icon: "target" },
          { label: "Traffic preview", icon: "activity" },
        ],
      },
      "virtual-patching": {
        layout: "loop",
        nodes: [
          { label: "Exploit", icon: "bug" },
          { label: "Virtual patch", icon: "shield-check" },
          { label: "Edge blocked", icon: "shield-ban" },
          { label: "Code fix PR", icon: "git-pull-request" },
          { label: "Patch retired", icon: "circle-check" },
        ],
      },
      "agentic-context": {
        layout: "fork",
        nodes: [
          { label: "Live probe", icon: "radio" },
          { label: "WAF", icon: "shield-check" },
          { label: "Agentic Code Analysis", icon: "code" },
          { label: "Agentic DAST", icon: "scan" },
          { label: "Resolve", icon: "git-merge" },
        ],
      },
    },
  },

  "agentic-code-analysis": {
    hero: {
      layout: "branch",
      nodes: [
        { label: "Code", icon: "folder-code" },
        { label: "Scan", icon: "file-code" },
        { label: "Review fix", icon: "user-check" },
        { label: "Pull request", icon: "git-pull-request" },
        { label: "Reachable paths", icon: "route" },
        { label: "Resolve", icon: "git-merge" },
      ],
    },
    features: {
      "sast": {
        layout: "branch",
        nodes: [
          { label: "Finding", icon: "file-warning" },
          { label: "CWE mapping", icon: "tags" },
          { label: "Suggested fix", icon: "wand-sparkles" },
          { label: "Create PR", icon: "git-pull-request" },
          { label: "Risk metrics", icon: "gauge" },
          { label: "Resolve", icon: "git-merge" },
        ],
      },
      "sca": {
        layout: "loop",
        nodes: [
          { label: "Manifest", icon: "package" },
          { label: "CVE scan", icon: "scan-search" },
          { label: "Severity", icon: "triangle-alert" },
          { label: "Fixed version", icon: "circle-arrow-up" },
          { label: "Upgrade PR", icon: "git-pull-request" },
        ],
      },
      "sbom-graph": {
        layout: "fork",
        nodes: [
          { label: "Repository", icon: "folder-code" },
          { label: "SBOM", icon: "network" },
          { label: "Components", icon: "boxes" },
          { label: "Licenses", icon: "scale" },
          { label: "Risky paths", icon: "route" },
        ],
      },
      "compliance-mapper": {
        layout: "fork",
        nodes: [
          { label: "Scan findings", icon: "list" },
          { label: "Compliance mapper", icon: "clipboard-check" },
          { label: "Frameworks", icon: "shield-check" },
          { label: "Failing controls", icon: "circle-x" },
          { label: "Audit report", icon: "file-text" },
        ],
      },
    },
  },

  "agentic-dast": {
    hero: {
      layout: "loop",
      closed: true,
      nodes: [
        { label: "Apps + OS", icon: "monitor-cog" },
        { label: "DAST scan", icon: "scan" },
        { label: "Exploit proof", icon: "file-check" },
        { label: "AXION (optional)", icon: "bot" },
        { label: "Fix & retest", icon: "refresh-cw" },
      ],
    },
    features: {
      issues: {
        layout: "fork",
        nodes: [
          { label: "Target", icon: "globe" },
          { label: "Issues", icon: "bug" },
          { label: "Severity", icon: "triangle-alert" },
          { label: "Evidence", icon: "file-search" },
          { label: "Owner", icon: "user-check" },
        ],
      },
      "vulnerability-reports": {
        layout: "branch",
        nodes: [
          { label: "Scan", icon: "scan" },
          { label: "Report", icon: "file-text" },
          { label: "Summary", icon: "presentation" },
          { label: "Export", icon: "download" },
          { label: "Remediation", icon: "wrench" },
          { label: "Retest", icon: "refresh-cw" },
        ],
      },
      "ai-assistant": {
        layout: "loop",
        closed: true,
        nodes: [
          { label: "Question", icon: "message-square" },
          { label: "AXION", icon: "bot" },
          { label: "Explain finding", icon: "lightbulb" },
          { label: "Fix guidance", icon: "wrench" },
          { label: "Retest", icon: "refresh-cw" },
        ],
      },
    },
  },

  "api-security": {
    hero: {
      layout: "lanes",
      lanes: ["API discovery", "API testing"],
      nodes: [
        { label: "Live traffic", icon: "activity" },
        { label: "Discovery", icon: "radar" },
        { label: "Shadow APIs", icon: "eye-off" },
        { label: "API inventory", icon: "network" },
        { label: "Tiered tests", icon: "scan-search" },
        { label: "Findings", icon: "file-search" },
      ],
    },
    features: {
      "api-discovery": {
        layout: "fork",
        nodes: [
          { label: "Live traffic", icon: "activity" },
          { label: "Discovery", icon: "radar" },
          { label: "Inventory", icon: "list" },
          { label: "Shadow APIs", icon: "eye-off" },
          { label: "Zombie APIs", icon: "ghost" },
        ],
      },
      "security-testing": {
        layout: "branch",
        nodes: [
          { label: "Endpoints", icon: "network" },
          { label: "Tier 0", icon: "layers" },
          { label: "Tier 1 auth", icon: "key-round" },
          { label: "Tier 2 BOLA", icon: "user-x" },
          { label: "Run history", icon: "history" },
          { label: "Findings", icon: "file-search" },
        ],
      },
    },
  },

  "agentic-cloud-security": {
    hero: {
      layout: "loop",
      nodes: [
        { label: "AWS · Azure · GCP", icon: "cloud" },
        { label: "CSPM scan", icon: "cloud-cog" },
        { label: "Findings", icon: "file-search" },
        { label: "Exposure weight", icon: "scan-search" },
        { label: "Resolve", icon: "git-merge" },
      ],
    },
    features: {
      "posture-dashboard": {
        layout: "fork",
        nodes: [
          { label: "Cloud accounts", icon: "cloud" },
          { label: "Posture score", icon: "gauge" },
          { label: "Per provider", icon: "layers" },
          { label: "Severity", icon: "triangle-alert" },
          { label: "Top misconfigs", icon: "list-ordered" },
        ],
      },
      "iam-review": {
        layout: "branch",
        nodes: [
          { label: "Identities", icon: "users" },
          { label: "IAM review", icon: "user-cog" },
          { label: "Over-privileged", icon: "shield-alert" },
          { label: "Least privilege", icon: "shield-check" },
          { label: "Stale keys", icon: "key-round" },
          { label: "Rotate", icon: "refresh-cw" },
        ],
      },
      "public-exposure": {
        layout: "fork",
        nodes: [
          { label: "Internet", icon: "globe" },
          { label: "Exposure scan", icon: "radar" },
          { label: "Public buckets", icon: "database" },
          { label: "Open ports", icon: "network" },
          { label: "WAF · DAST signal", icon: "link" },
        ],
      },
      "resolve-weight": {
        layout: "loop",
        nodes: [
          { label: "Exposure", icon: "globe" },
          { label: "Suggested weight", icon: "scale" },
          { label: "Signals", icon: "link" },
          { label: "Team confirms", icon: "user-check" },
          { label: "Ranked queue", icon: "list-ordered" },
        ],
      },
    },
  },
};
