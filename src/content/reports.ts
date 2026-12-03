export interface ReportSection {
  heading: string;
  body?: string;
  items?: string[];
}

export interface Report {
  slug: string;
  kind: string;
  title: string;
  summary: string;
  highlights: string[];
  sections: ReportSection[];
  cover: string;
  pdf: string;
  pdfName: string;
}

export const reports: Report[] = [
  {
    slug: "athena-dast",
    kind: "Datasheet",
    title: "Athena DAST as a Service",
    summary:
      "Autonomous pentesting. Human expertise that goes further. Discover real exposure across web applications and APIs. Athena pairs autonomous testing with specialists who investigate business logic, access boundaries and attack chains.",
    highlights: [
      "AI testing across web applications and APIs, with specialists for the investigation that a scan does not finish",
      "Validated findings, with proof, then a retest that confirms the fix",
      "Human review of business logic, role and tenant boundaries, and multi-step attack paths",
      "Linux assessment, PII discovery, and validation of findings imported from Tenable Nessus and Rapid7 InsightVM",
    ],
    sections: [
      {
        heading: "Summary",
        body: "Go beyond the scan. Autonomous breadth, human depth, and evidence you can act on. Testing runs from reconnaissance and attack-surface mapping through to prioritised findings, then from those findings to verified fixes across web applications, APIs, Linux hosts and exposed personal data.",
      },
      {
        heading: "What you’ll learn",
        items: [
          "How reconnaissance fingerprints the stack and framework, maps entry points and API routes, and analyses JavaScript bundles for endpoints and secrets",
          "How attack-surface mapping records discovered endpoints, trust boundaries, high-value targets and a backwards-reachable API surface",
          "How specialists validate exploitability and explain the business impact, including false positives",
          "How a connected workflow imports third-party findings, validates them, prioritises what to fix and retests after the change",
          "How application size is set by unique endpoints, user roles and critical workflows, with human testing included in every size",
          "How compliance assessments support evidence for agreed CIS Benchmarks, HIPAA and PCI DSS v4.0.1",
        ],
      },
      {
        heading: "Application sizing",
        body: "One application and its agreed APIs, in one environment. Size by the highest applicable band. An endpoint is one HTTP method and route template. A workflow is a critical business journey.",
        items: [
          "S: 1–25 unique endpoints, up to 2 user roles, up to 3 critical workflows",
          "M: 26–75 endpoints, up to 4 roles, up to 6 workflows",
          "L: 76–150 endpoints, up to 6 roles, up to 10 workflows",
          "XL: 151–300 endpoints, up to 10 roles, up to 15 workflows",
          "Over 300 endpoints, 10 roles or 15 workflows, additional applications, Linux hosts, PII discovery and compliance assessments are scoped separately",
        ],
      },
      {
        heading: "Compliance assessments",
        body: "Technical assurance that supports your compliance evidence. Framework alignment supports evidence, not certification. Required formal external ASV scans are delivered separately by a PCI SSC-approved ASV.",
        items: [
          "CIS Benchmarks: authenticated Linux configuration and hardening checks against agreed benchmarks and profiles",
          "HIPAA: technical testing for weaknesses affecting ePHI access, authentication and transmission security",
          "PCI DSS: vulnerability assessment and penetration testing aligned to agreed PCI DSS v4.0.1 requirements",
          "What your team receives: exploit proof and business impact, prioritised remediation actions, and a retest for closure and residual risk",
        ],
      },
    ],
    cover: "/assets/reports/01DAST.jpg.jpeg",
    pdf: "/assets/reports/Axiler-Athena-DAST.pdf",
    pdfName: "Axiler-Athena-DAST.pdf",
  },
  {
    slug: "athena-cloud-security",
    kind: "Datasheet",
    title: "Athena Agentic Cloud Security",
    summary:
      "Cloud exposure, ranked alongside code vulnerabilities and live attack probes, and fixed in one click. Athena Agentic Cloud Security detects IAM misconfigurations, publicly exposed storage and network exposure, then shares that context with the rest of the Athena suite and Axiler Resolve.",
    highlights: [
      "Cloud agnostic by design, with each account’s posture rolled into one view",
      "IAM review for excessive permissions, stale access keys and risky cross-account trust",
      "Public buckets, open security groups and internet-facing load balancers, linked to runtime evidence",
      "A suggested Resolve weight that your team verifies before the finding is ranked",
    ],
    sections: [
      {
        heading: "Summary",
        body: "A public storage bucket or an over-privileged role shares context with Agentic SAST, Agentic WAF, Agentic DAST and Axiler Resolve, instead of sitting in a separate cloud backlog. Your team sees account posture, reviews identity risk, and connects public exposure to live probes before the finding enters the ranked queue.",
      },
      {
        heading: "What you’ll learn",
        items: [
          "How the posture dashboard shows an overall score, a severity breakdown and the top misconfigurations ranked by exposure",
          "How IAM findings carry the exact policy scope and a last-used timestamp",
          "How drift detection tracks security-group and network-policy changes over time",
          "How a publicly exposed resource is correlated with matching WAF probes and DAST hits on the same service",
          "How Agentic Cloud Security shares that exposure with SAST deploy paths, WAF, DAST and API Security",
          "Deployment on Multi-Tenant Cloud, Dedicated Cloud or a customer VPC, with checks aligned to CIS, SOC 2 and related controls",
        ],
      },
    ],
    cover: "/assets/reports/02Cloud-Security.jpg.jpeg",
    pdf: "/assets/reports/Axiler-Athena-Cloud-Security.pdf",
    pdfName: "Axiler-Athena-Cloud-Security.pdf",
  },
  {
    slug: "athena-agentic-sast",
    kind: "Datasheet",
    title: "Athena Agentic SAST",
    summary:
      "Shift-left static testing from a code scan to a merged fix. Agentic SAST continuously scans source code, secrets, open-source dependencies, container images, Android packages and infrastructure as code, then opens a context-rich pull request instead of leaving an unranked backlog.",
    highlights: [
      "Seven scan types per application, from source and dependencies to IaC, containers, Android packages and an SBOM",
      "A side-by-side diff of the vulnerable code and the suggested fix, then a pull request in your source-control workflow",
      "Built-in secrets detection and one-click token revocation, with no external vault or console",
      "A live WAF probe traced back to the repository path, blocked at the edge while engineering reviews the fix",
    ],
    sections: [
      {
        heading: "Summary",
        body: "Agentic SAST takes static analysis from a passive alert list to a closed loop. Findings carry CWE and OWASP mapping, confidence, severity, impact and likelihood. Across the Athena suite, those findings are shared with Agentic WAF, Agentic DAST and Axiler Resolve so the same flaw is prioritised once.",
      },
      {
        heading: "What you’ll learn",
        items: [
          "How code review compares vulnerable code with the AI-suggested fix and opens a pull request without leaving the workflow",
          "How secrets detection covers private keys, cloud credentials, database strings, API keys and access tokens, and whether a secret is still active",
          "How dependency scanning shows installed versus fixed versions, and how the SBOM maps direct and transitive packages",
          "How Terraform, CloudFormation and similar templates are scanned for permissive IAM and open security groups",
          "How container images and Android packages are scanned before deployment",
          "How the compliance mapper rolls findings up against CIS v8, ISO 27001, OWASP Top 10, PCI DSS v4 and SOC 2",
        ],
      },
    ],
    cover: "/assets/reports/03Agentic-SAST.jpg.jpeg",
    pdf: "/assets/reports/Axiler-Athena-Agentic-SAST.pdf",
    pdfName: "Axiler-Athena-Agentic-SAST.pdf",
  },
  {
    slug: "athena-agentic-waf",
    kind: "Datasheet",
    title: "Athena Agentic WAF",
    summary:
      "Runtime protection for modern apps, APIs and multi-domain environments. Agentic WAF monitors live traffic, blocks attacks with machine learning and rules, turns a plain-language request into WAF policy, and shares every confirmed probe with the rest of the AppSec Suite.",
    highlights: [
      "Dual detection on the same traffic: machine learning plus rules",
      "An AI rule generator that turns a plain-language description into a rule you review and deploy",
      "Virtual patching that blocks a vulnerable route or parameter at the edge while engineering ships the fix",
      "Confirmed probes shared so Agentic SAST can open a pull request and Agentic DAST can retest",
    ],
    sections: [
      {
        heading: "Summary",
        body: "Every confirmed probe becomes shared context instead of a dead-end block list. Agentic SAST prioritises the code path, Agentic DAST queues a retest, and Axiler Resolve ranks the finding. Rate limiting, flood protection and JA4 fingerprint blocking work together as one DoS defence layer.",
      },
      {
        heading: "What you’ll learn",
        items: [
          "How every request can be inspected for attack type, HTTP detail, client origin and machine-learning confidence without leaving the WAF workspace",
          "How the investigation queue assigns owners, shows the attack timeline and can push a ticket to Jira or Slack",
          "Which threat-intel sources are connected, and that each one uses a licence or API key you bring",
          "How virtual patches are scoped to the vulnerable route or parameter and deployed in minutes",
          "How AI training crawlers are blocked while trusted search and uptime bots are allowed through",
          "How domains, certificates and machine-learning sensitivity are managed for multi-domain coverage",
        ],
      },
    ],
    cover: "/assets/reports/04Agentic-WAF.jpg.jpeg",
    pdf: "/assets/reports/Axiler-Athena-Agentic-WAF.pdf",
    pdfName: "Axiler-Athena-Agentic-WAF.pdf",
  },
  {
    slug: "athena-api-security",
    kind: "Datasheet",
    title: "Athena API Security",
    summary:
      "Inventory every API and test it in tiers, from passive probes to authenticated broken-object-level access and mass-assignment checks. Discovery includes the shadow routes nobody documented and the deprecated zombie APIs that are still taking traffic.",
    highlights: [
      "A host-level inventory of every endpoint, including shadow and zombie APIs",
      "Three test tiers: passive probes, authenticated routes, then BOLA and mass assignment with two identities",
      "Sensitive parameters, including PII, credentials and tokens, classified before testing starts",
      "Exposure shared with Agentic SAST, Agentic WAF, Agentic DAST and Axiler Resolve",
    ],
    sections: [
      {
        heading: "Summary",
        body: "Athena API Security closes the exposure gap most programmes miss: APIs nobody remembers are still live. Findings from a shadow endpoint, a BOLA result or a sensitive parameter are ranked in one backlog, so the team fixes the exposure once instead of chasing it across separate tools.",
      },
      {
        heading: "What you’ll learn",
        items: [
          "How collections group routes by host, with a risk score and traffic volume on each collection",
          "How shadow APIs are undocumented or unexpected routes, and zombie APIs are deprecated endpoints still receiving calls",
          "What Tier 0, Tier 1 and Tier 2 each cover, from unauthenticated header and path probes to dual-identity abuse tests",
          "How run history, live results and per-target issue counts are kept with each scan",
          "How API endpoint inventory is shared for SAST controller mapping, WAF rule coverage and DAST targeting",
          "Deployment on Multi-Tenant Cloud, Dedicated Cloud or a customer VPC, consistent with the Athena AppSec Suite",
        ],
      },
    ],
    cover: "/assets/reports/05API-Security.jpg.jpeg",
    pdf: "/assets/reports/Axiler-Athena-API-Security.pdf",
    pdfName: "Axiler-Athena-API-Security.pdf",
  },
  {
    slug: "axiler-resolve",
    kind: "Datasheet",
    title: "Axiler Resolve",
    summary:
      "Detect with agents. Prioritise with Resolve. One correlated, ranked, human-approved remediation queue across every Athena module and 30+ third-party tools.",
    highlights: [
      "One queue across five Athena modules and 30+ third-party tools, including Snyk, Semgrep and Checkmarx",
      "Each finding ranked once, by exploitability, reachability and verified business impact",
      "An asset weight suggested from exposure context, which your team confirms or resets",
      "A human signs off before a fix ships, so a false-positive change does not reach production",
    ],
    sections: [
      {
        heading: "Summary",
        body: "Athena’s five agentic modules find risk across code, runtime, applications, operating systems, APIs and cloud. Resolve ingests third-party scanners as well, correlates the same issue wherever it appears, verifies asset weight, and turns scattered findings into one remediation-ready queue. Without it, the same finding is triaged differently depending on which dashboard flags it first, and the business context captured at scan time is gone by the time the ticket is created.",
      },
      {
        heading: "What you’ll learn",
        items: [
          "How to connect Athena modules or the scanners you already run, without a rip-and-replace",
          "How SAST, DAST, WAF, API and cloud agents share context on the same finding",
          "How Resolve correlates that context, verifies asset weight and builds one ranked queue",
          "How fixes are routed with full cross-module context, then retested until the risk is gone",
          "Why AppSec, platform, security leadership and compliance teams each get one defensible view instead of five severity lists",
          "How a public storage bucket or an over-privileged IAM role ranks in the same queue, with the same urgency, as a reachable code vulnerability",
        ],
      },
    ],
    cover: "/assets/reports/06Axiler-Resolve.jpg.jpeg",
    pdf: "/assets/reports/Axiler-Resolve.pdf",
    pdfName: "Axiler-Resolve.pdf",
  },
];

export function reportPath(slug: string) {
  return `/reports/${slug}`;
}

export function getReport(slug: string) {
  return reports.find((report) => report.slug === slug);
}
