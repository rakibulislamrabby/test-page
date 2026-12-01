import type { Product } from "./products-data";

export type ProductOverviewVisual = {
  type: "mock";
  title: string;
  mock: "sast" | "dast" | "waf" | "api" | "cloud";
};

export interface ProductOverviewMeta {
  module: string;
  icon: string;
  iconClass: string;
  highlights: string[];
  visual: ProductOverviewVisual;
}

export const productOverviewMeta: Record<Product["slug"], ProductOverviewMeta> = {
  "agentic-waf": {
    module: "Module 03",
    icon: "shield",
    iconClass: "po-icon--sky",
    highlights: ["AI rule generator", "Virtual patching", "Live probe sharing"],
    visual: { type: "mock", title: "Live traffic", mock: "waf" },
  },
  "agentic-code-analysis": {
    module: "Module 01",
    icon: "code-2",
    iconClass: "po-icon--navy",
    highlights: ["SAST", "Secrets", "IaC", "SCA", "Mobile Apps", "Containers", "Compliance Mapper"],
    visual: { type: "mock", title: "SAST", mock: "sast" },
  },
  "agentic-dast": {
    module: "Module 02",
    icon: "radar",
    iconClass: "po-icon--green",
    highlights: ["Hosts", "Issues", "Artifacts", "AXION assistant"],
    visual: { type: "mock", title: "Live scan", mock: "dast" },
  },
  "api-security": {
    module: "Module 04",
    icon: "wifi",
    iconClass: "po-icon--amber",
    highlights: ["API inventory", "Shadow APIs", "BOLA testing"],
    visual: { type: "mock", title: "API inventory", mock: "api" },
  },
  "agentic-cloud-security": {
    module: "Module 05",
    icon: "cloud",
    iconClass: "po-icon--slate",
    highlights: ["Multi-cloud CSPM", "IAM review", "Verify weight"],
    visual: { type: "mock", title: "Cloud posture", mock: "cloud" },
  },
};
