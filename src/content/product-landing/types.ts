export interface ProductLandingPill {
  label: string;
  icon?: string;
}

export interface ProductLandingFeatureImage {
  title?: string;
  src: string;
  alt?: string;
  width?: number;
  height?: number;
}

export interface ProductLandingFeature {
  eyebrow: string;
  title: string;
  description: string;
  anchor?: string;
  bullets?: string[];
  image?: string;
  imageAlt?: string;
  images?: ProductLandingFeatureImage[];
  reverse?: boolean;
  visual?: "waf-log" | "waf-investigation" | "waf-dashboard" | "ai-chat" | "agent-sync" | "virtual-patch" | "crawler-block" | "cloud-posture" | "cloud-iam" | "cloud-exposure" | "cloud-resolve";
}

export interface ProductLandingThreat {
  title: string;
  description: string;
  icon: string;
  anchor?: string;
}

export interface ProductLandingStat {
  value: string;
  label: string;
}

export interface ProductLandingSastCorrelationStep {
  title: string;
  description: string;
  image: ProductLandingFeatureImage;
}

export interface ProductLandingSastCorrelation {
  anchor?: string;
  eyebrow: string;
  title: string;
  description: string;
  requirement: string;
  wafEnd: { title: string; description: string };
  sastEnd: { title: string; description: string };
  steps: ProductLandingSastCorrelationStep[];
  ctaLabel: string;
  ctaHref: string;
}

export interface ProductLandingAgentGate {
  anchor?: string;
  eyebrow: string;
  title: string;
  description: string;
  agentName: string;
  agentLine: string;
  product: string;
  code: string;
  status: string;
  gateDetail: string;
  decision: string;
  appName: string;
  appDetail: string;
  also: string;
}

export interface ProductLandingCrawlerProtection {
  anchor?: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  blocked: string[];
  allowed: string[];
}

export interface ProductLandingHighlightTagGroup {
  label: string;
  items: string[];
}

export interface ProductLandingHighlightSection {
  anchor?: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  image: string;
  imageAlt: string;
  badge?: string;
  tags?: ProductLandingHighlightTagGroup[];
}

export interface ProductLandingContent {
  heroEyebrow: string;
  heroTitle: string;
  heroHighlight?: string;
  heroDescription: string;
  heroImage?: string;
  heroImageAlt?: string;
  heroVisual?: "cloud-posture" | "cloud-iam" | "cloud-exposure" | "cloud-resolve";
  heroNote?: string;
  featuresIntroTitle?: string;
  ctaSubtext?: string;
  pills: ProductLandingPill[];
  stats?: ProductLandingStat[];
  features: ProductLandingFeature[];
  sastCorrelation?: ProductLandingSastCorrelation;
  agentGate?: ProductLandingAgentGate;
  crawlerProtection?: ProductLandingCrawlerProtection;
  highlightSection?: ProductLandingHighlightSection;
  threatsEyebrow: string;
  threatsTitle: string;
  threats: ProductLandingThreat[];
  suiteEyebrow: string;
  suiteTitle: string;
  suiteDescription: string;
}
