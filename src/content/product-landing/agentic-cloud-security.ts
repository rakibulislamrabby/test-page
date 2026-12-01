import type { ProductLandingContent } from "./types";

export const agenticCloudSecurityLanding: ProductLandingContent = {
  heroEyebrow: "Cloud posture · Agentic module",
  heroTitle: "Agentic Cloud Security,",
  heroHighlight: "CSPM with shared context",
  heroDescription:
    "Scan AWS, Azure, and GCP for IAM misconfigs, public storage, and network exposure. Cloud findings share context with SAST, WAF, DAST, and Resolve so a public bucket ranks with the same urgency as a code flaw or live probe.",
  heroVisual: "cloud-posture",
  heroNote: "Multi-cloud CSPM · IAM review · Public exposure · Resolve weight",
  featuresIntroTitle: "Cloud posture that shares exposure context downstream",
  ctaSubtext:
    "See multi-cloud posture scoring, IAM review queues, and Resolve asset weight verification in a demo tailored to your cloud estate.",
  pills: [
    { label: "AWS · Azure · GCP", icon: "cloud" },
    { label: "IAM misconfigs", icon: "user-cog" },
    { label: "Public exposure", icon: "globe" },
    { label: "Verify asset weight", icon: "scale" },
  ],
  stats: [
    { value: "Multi-cloud", label: "AWS, Azure, and GCP posture" },
    { value: "CSPM", label: "Policy checks across accounts" },
    { value: "IAM", label: "Over-privileged role detection" },
    { value: "Agent sync", label: "Shared exposure context" },
  ],
  features: [
    {
      eyebrow: "Posture dashboard",
      anchor: "posture-dashboard",
      title: "Score posture across every cloud account in one view",
      description:
        "The posture dashboard rolls up pass rates, open findings, and provider-level risk for AWS, Azure, and GCP. Drill from summary scores into the misconfigurations that matter most.",
      bullets: [
        "Overall pass rate and severity breakdown",
        "Per-provider posture scores and open findings",
        "Top misconfigurations ranked by exposure",
      ],
      visual: "cloud-posture",
    },
    {
      eyebrow: "IAM review",
      anchor: "iam-review",
      title: "Catch over-privileged roles before they become blast radius",
      description:
        "IAM review surfaces roles and users with excessive permissions, stale access keys, and risky cross-account trust. Each finding shows the policy scope and when the identity was last used.",
      bullets: [
        "Over-privileged roles and users in one queue",
        "Stale keys and risky trust relationships",
        "Policy scope on every row",
      ],
      visual: "cloud-iam",
      reverse: true,
    },
    {
      eyebrow: "Public exposure",
      anchor: "public-exposure",
      title: "Find internet-facing assets linked to runtime signals",
      description:
        "Public exposure highlights open storage, security groups, and load balancers that face the internet. Findings correlate with WAF probes, DAST hits, and Resolve weight suggestions.",
      bullets: [
        "Public buckets, security groups, and edge assets",
        "Linked WAF and DAST signals on the same resource",
        "Drift detection on network policies",
      ],
      visual: "cloud-exposure",
    },
    {
      eyebrow: "Resolve weight",
      anchor: "resolve-weight",
      title: "Verify suggested asset weight before it enters the queue",
      description:
        "Resolve suggests asset weight from cloud exposure, live probes, and exploit proof. Your team confirms the weight is legit or sets their own before the finding is ranked for remediation.",
      bullets: [
        "Suggested weight from exposure and runtime context",
        "Correlated WAF, DAST, and SAST signals attached",
        "Manual override when business context differs",
      ],
      visual: "cloud-resolve",
      reverse: true,
    },
  ],
  threatsEyebrow: "Cloud coverage",
  threatsTitle: "Secure cloud posture before misconfigurations become breaches",
  threats: [
    {
      title: "Public storage",
      description:
        "Detect publicly readable buckets and blobs before data leaks.",
      icon: "database",
    },
    {
      title: "IAM excess",
      description:
        "Flag roles with administrator access and overly broad policies.",
      icon: "user-cog",
    },
    {
      title: "Network exposure",
      description:
        "Catch open security groups and internet-facing services.",
      icon: "network",
    },
    {
      title: "Multi-cloud drift",
      description:
        "Track posture changes across AWS, Azure, and GCP accounts.",
      icon: "cloud",
    },
    {
      title: "Compliance mapping",
      description:
        "Align cloud findings to CIS, SOC 2, and framework controls.",
      icon: "clipboard-check",
    },
    {
      title: "Agent correlation",
      description:
        "Share cloud exposure with WAF, SAST, DAST, and Resolve agents.",
      icon: "git-merge",
    },
  ],
  suiteEyebrow: "AppSec Suite",
  suiteTitle: "Cloud Security is one agent in a connected stack",
  suiteDescription:
    "Agentic Cloud Security shares exposure context with Agentic Code Analysis, WAF, DAST, and API Security. Axiler Resolve ranks what matters. Your team approves once, then fixes with full context.",
};
