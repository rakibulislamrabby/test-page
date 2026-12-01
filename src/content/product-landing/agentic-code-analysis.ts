import type { ProductLandingContent } from "./types";

export const agenticSastLanding: ProductLandingContent = {
  heroEyebrow: "Shift-left · Agentic module",
  heroTitle: "Agentic Code Analysis,",
  heroHighlight: "from scan to merged fix",
  heroDescription:
    "Scan source code, dependencies, infrastructure as code, Android packages, and container images. Review findings, create PRs in one click, and share reachability with WAF, DAST, and Resolve automatically.",
  heroImage: "/assets/screenshot/sast-code-vuln-with-create-pr-fi.png",
  heroImageAlt:
    "Agentic Code Analysis code review showing CWE mapping, vulnerable vs fixed code comparison, and Create PR action for an open redirect finding",
  heroNote: "SAST · SCA · IaC · APK · Container image scanning",
  featuresIntroTitle: "Shift-left security that shares reachability downstream",
  ctaSubtext:
    "See SAST, SCA, IaC, APK, and container image scanning in a demo tailored to your repos.",
  pills: [
    { label: "SAST", icon: "code-2" },
    { label: "SCA", icon: "package" },
    { label: "IaC", icon: "file-code" },
    { label: "APK", icon: "smartphone" },
    { label: "Container image scanning", icon: "container" },
  ],
  stats: [
    { value: "Create PR", label: "Ship fixes from code review" },
    { value: "CWE map", label: "Compliance-ready finding context" },
    { value: "Secrets", label: "Detect and revoke leaked tokens" },
    { value: "Agent sync", label: "Reachability shared downstream" },
  ],
  features: [
    {
      eyebrow: "SAST",
      anchor: "sast",
      title: "Review findings with CWE context, then ship the fix as a PR",
      description:
        "Every finding opens with severity, CWE and OWASP mapping, confidence, impact, and likelihood. Compare vulnerable code against the AI-suggested fix side by side, then create a pull request without leaving the SAST console.",
      bullets: [
        "CWE, OWASP, and risk metrics on every finding",
        "Vulnerable vs suggested code in one panel",
        "Create PR from the same review workflow",
      ],
      image: "/assets/screenshot/sast-code-vuln-with-create-pr-fi.png",
      imageAlt:
        "Code review finding details with CWE-601 open redirect, risk metrics, and Create PR button with current vs suggested code",
    },
    {
      eyebrow: "SCA",
      anchor: "sca",
      title: "Prioritize CVEs across your dependency tree",
      description:
        "Scan summaries break down critical, high, medium, and low findings at a glance. Filter by package, CVE, or severity, then drill into installed vs fixed versions for every vulnerable dependency.",
      bullets: [
        "Scan summary with severity breakdown",
        "Search by package, CVE, title, or file",
        "Installed and fixed version on every row",
      ],
      image: "/assets/screenshot/sast-package-level-vuln.png",
      imageAlt:
        "Package vulnerability scan summary with 76 findings and table of CVEs across bson, fsevents, minimist, and other dependencies",
      reverse: true,
    },
    {
      eyebrow: "SBOM",
      anchor: "sbom-graph",
      title: "Map your supply chain with an interactive dependency graph",
      description:
        "Generate a software bill of materials for every scan. Explore components, licenses, and vulnerabilities, then switch to the force graph to see which packages sit on risky paths in your dependency tree.",
      bullets: [
        "420+ components catalogued per scan",
        "Color-coded nodes by severity",
        "Drag, zoom, and click for component detail",
      ],
      image: "/assets/screenshot/sast-sbom-graph-visual-showing-vuln-scan.png",
      imageAlt:
        "SBOM dependency force graph showing 420 components, 1,069 edges, and vulnerable nodes highlighted by severity",
    },
    {
      eyebrow: "Compliance mapper",
      anchor: "compliance-mapper",
      title: "Map AppSec scan results to the frameworks auditors ask for",
      description:
        "Compliance Mapper rolls up your SAST findings against CIS, ISO 27001, OWASP Top 10, PCI DSS, and SOC 2 controls. See pass rates, failing controls, and where remediation will move the needle before audit season.",
      bullets: [
        "CIS v8, ISO 27001, OWASP, PCI DSS v4, and SOC 2 views",
        "Pass, fail, and total counts per framework",
        "Top failing controls linked back to scan findings",
      ],
      image: "/assets/screenshot/sast-compliance-mapper.png",
      imageAlt:
        "Compliance Mapper dashboard showing CIS v8, ISO 27001, OWASP Top 10, PCI DSS v4, and SOC 2 pass rates with top failing controls",
      reverse: true,
    },
  ],
  highlightSection: {
    anchor: "secret-revocation",
    eyebrow: "Secrets detection",
    title: "Revoke leaked tokens without wiring up another tool",
    description:
      "When Axiler finds exposed credentials in your repositories, you can revoke active tokens directly from the Secrets workflow. No AWS console integration, no vault connector, and no extra setup required.",
    badge: "No integration required",
    bullets: [
      "Detect private keys, cloud credentials, database URIs, and API tokens",
      "Revoke compromised tokens from the platform, not a separate tool",
      "Filter by detector type, severity, and verification status",
    ],
    image: "/assets/screenshot/sast-secret-detecting.png",
    imageAlt:
      "Secrets findings table showing PrivateKey, MongoDB, AWS, and URI detectors with critical severity and unverified status",
    tags: [
      {
        label: "Built-in detectors",
        items: ["PrivateKey", "AWS", "MongoDB", "URI", "Generic API Key", "Box"],
      },
    ],
  },
  sastCorrelation: {
    anchor: "waf-correlation",
    eyebrow: "SAST + WAF correlation",
    title: "Turn live probes into code-level investigations",
    description:
      "Connect Agentic Code Analysis with Agentic WAF and a runtime attack becomes a prioritized code review. Trace the probe to the files that matter, review the AI-generated fix, and open a PR while virtual patches keep production protected.",
    requirement: "Available only when Agentic WAF is connected to your SAST workspace.",
    wafEnd: {
      title: "Runtime remediation",
      description:
        "Virtual patches and generated WAF rules protect the vulnerable route while engineering reviews the fix. Traffic stays blocked at the edge from the moment the probe is confirmed.",
    },
    sastEnd: {
      title: "Code remediation",
      description:
        "Agentic Code Analysis maps the attack parameter to relevant source files, surfaces vulnerable vs fixed code, and lets you create a PR from the same correlated workflow.",
    },
    steps: [
      {
        title: "Map the probe to source files",
        description:
          "A SQL injection hit on a live route is traced through your repo. The relation map highlights the services, DAOs, and utilities Agentic Code Analysis should prioritize for review.",
        image: {
          title: "Relation map",
          src: "/assets/screenshot/waf-sast-correlation.png",
          alt:
            "Generated rules relation map linking a SQL injection WAF probe to relevant source files in the codebase",
          width: 3024,
          height: 1786,
        },
      },
      {
        title: "Review the fix and deploy to code",
        description:
          "See vulnerable and patched code side by side, validate business impact, then create a pull request. The WAF probe that triggered the work stays linked through the entire review.",
        image: {
          title: "Code analysis",
          src: "/assets/screenshot/waf-rule-gen.png",
          alt:
            "Code analysis results showing vulnerable and fixed SQL injection code with Create PR action",
          width: 3024,
          height: 1890,
        },
      },
    ],
    ctaLabel: "Explore Agentic WAF",
    ctaHref: "/products/agentic-waf",
  },
  threatsEyebrow: "Shift-left coverage",
  threatsTitle: "Scan code, dependencies, infrastructure, packages, and images",
  threats: [
    {
      title: "SAST",
      description: "Review source code findings before merge.",
      icon: "code-2",
    },
    {
      title: "SCA",
      description: "Inspect vulnerable packages and dependencies.",
      icon: "package",
    },
    {
      title: "IaC",
      description: "Scan infrastructure as code for misconfigurations.",
      icon: "file-code",
      anchor: "iac",
    },
    {
      title: "APK",
      description: "Scan Android application packages.",
      icon: "smartphone",
      anchor: "apk",
    },
    {
      title: "Container image scanning",
      description: "Scan container images for known risks.",
      icon: "container",
      anchor: "container-image-scanning",
    },
  ],
  suiteEyebrow: "AppSec Suite",
  suiteTitle: "Code analysis is one agent in a connected stack",
  suiteDescription:
    "Agentic Code Analysis shares reachability paths with Agentic WAF, DAST, API Security, and Cloud Security. Axiler Resolve ranks what matters. Your team approves once, then fixes with full context.",
};
