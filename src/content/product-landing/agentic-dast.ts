import type { ProductLandingContent } from "./types";

export const agenticDastLanding: ProductLandingContent = {
  heroEyebrow: "Dynamic testing · Agentic module",
  heroTitle: "Agentic DAST,",
  heroHighlight: "exploit proof in staging",
  heroDescription:
    "Probe running applications with live scans, triage every finding by CVSS, export audit-ready reports, and ask the AXION assistant for remediation guidance. Retest loops keep SAST, WAF, and Resolve aligned after every fix.",
  heroImage: "/assets/screenshot/dast-issues.png",
  heroImageAlt:
    "Agentic DAST issues dashboard showing 33 vulnerabilities with critical, high, medium, low, and info severity breakdown across targets and endpoints",
  heroNote: "Up to 95% vulnerability coverage · 94% validation success · AXION assistant",
  featuresIntroTitle: "Dynamic testing that shares exploit proof downstream",
  ctaSubtext:
    "See live issue triage, exportable vulnerability reports, and AI-guided pentest workflows in a demo tailored to your staging environment.",
  pills: [
    { label: "Issues by CVSS", icon: "shield-alert" },
    { label: "Exportable reports", icon: "file-text" },
    { label: "AXION AI assistant", icon: "sparkles" },
    { label: "Agent retest sync", icon: "refresh-cw" },
  ],
  stats: [
    { value: "Up to 95%", label: "App and OS vulnerability coverage" },
    { value: "94%", label: "Validation success rate" },
  ],
  features: [
    {
      eyebrow: "Issues",
      anchor: "issues",
      title: "Triage every vulnerability across scans and targets",
      description:
        "The Issues view rolls up findings from every host and scan session. Sort by CVSS, filter by severity, and jump from the queue to endpoint, method, and target context without losing the thread.",
      bullets: [
        "Severity summary across critical, high, medium, low, and info",
        "Sort by CVSS to prioritize what matters most",
        "Issue ID, target, method, and endpoint on every row",
      ],
      image: "/assets/screenshot/dast-issues.png",
      imageAlt:
        "DAST issues list with 33 vulnerabilities including insecure file upload, SQL injection, and blind SQLi across acme.com and axiler.com targets",
    },
    {
      eyebrow: "Vulnerability reports",
      anchor: "vulnerability-reports",
      title: "Audit-ready reports with proof of concept and export",
      description:
        "Open any finding for the full story: description, business impact, technical analysis, and step-by-step proof of concept. CVSS vector, confidence, and scan metadata stay attached for reviewers and auditors.",
      bullets: [
        "Confidence, CVSS score, and vector on every report",
        "Impact, technical analysis, and reproducible PoC steps",
        "Export PDF for stakeholders and compliance workflows",
      ],
      image: "/assets/screenshot/dast-report.png",
      imageAlt:
        "DAST vulnerability report for insecure file upload RCE with CVSS 9.8, technical analysis, and proof of concept steps",
      reverse: true,
    },
    {
      eyebrow: "AXION assistant",
      anchor: "ai-assistant",
      title: "Ask the AI pentest assistant about scans, hosts, and fixes",
      description:
        "The DAST AI Assistant answers questions in plain language about your latest scan results, which hosts carry the most critical findings, and how to remediate a specific vulnerability report.",
      bullets: [
        "Summarize scan results and critical host exposure",
        "Explain vulnerability reports in context",
        "Conversation history for pentest workflows",
      ],
      image: "/assets/screenshot/dast-chat-ai-asstance.png",
      imageAlt:
        "DAST AI Assistant chat with suggested prompts for scan summaries, critical hosts, and vulnerability explanations",
    },
  ],
  threatsEyebrow: "Dynamic coverage",
  threatsTitle: "Test running apps for the flaws attackers actually exploit",
  threats: [
    {
      title: "Injection attacks",
      description:
        "Find SQL injection, command injection, and similar flaws with exploit proof in staging.",
      icon: "bug",
    },
    {
      title: "Broken access control",
      description:
        "Catch IDOR, privilege escalation, and insecure direct object references on live routes.",
      icon: "lock",
    },
    {
      title: "File upload abuse",
      description:
        "Detect unrestricted uploads that lead to remote code execution or web shell placement.",
      icon: "upload",
    },
    {
      title: "Authentication flaws",
      description:
        "Surface weak login flows, session issues, and credential handling mistakes on real endpoints.",
      icon: "key-round",
    },
    {
      title: "API and web coverage",
      description:
        "Scan hosts with managed credentials across environments from one DAST console.",
      icon: "globe",
    },
    {
      title: "Live scan control",
      description:
        "Stream scans in real time, terminate sessions, and retest after every deploy.",
      icon: "activity",
    },
  ],
  suiteEyebrow: "AppSec Suite",
  suiteTitle: "DAST is one agent in a connected stack",
  suiteDescription:
    "Agentic DAST shares exploit proof with Agentic Code Analysis, WAF, API Security, and Cloud Security. Axiler Resolve ranks what matters. Your team approves once, then fixes with full context.",
};
