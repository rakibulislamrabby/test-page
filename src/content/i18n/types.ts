import type { ProductFlows } from "@/content/product-landing/flows";
import type { ProductLandingContent } from "@/content/product-landing/types";
import type { founder, offices } from "@/content/about-data";
import type { EventPageContent } from "@/content/events";
import type { listedPartners } from "@/content/partners-data";
import type { Product } from "@/content/products-data";
import type { SolutionPage } from "@/content/solution-pages";
import type {
  athenaModuleGroups,
  resolveCapabilities,
  workflowSteps,
} from "@/content/solutions-data";
import type { teamMembers } from "@/content/team-data";
import type { Overlay } from "./localize";

export type { Overlay };

/** Per-locale translations of the product pages, keyed by product slug. */
export interface ProductsOverlay {
  products: Record<string, Overlay<Product>>;
  landing: Record<string, Overlay<ProductLandingContent>>;
  flows: Record<string, Overlay<ProductFlows>>;
}

/** Per-locale translations of `/solutions/[slug]`, keyed by solution slug. */
export interface SolutionsOverlay {
  pages: Record<string, Overlay<SolutionPage>>;
}

/** Per-locale translations of `/events/[slug]`, keyed by event slug. */
export interface EventsOverlay {
  pages: Record<string, Overlay<EventPageContent>>;
}

export interface ResolveOverlay {
  resolveCapabilities: Overlay<typeof resolveCapabilities>;
  workflowSteps: Overlay<typeof workflowSteps>;
  athenaModuleGroups: Overlay<typeof athenaModuleGroups>;
}

export interface CompanyOverlay {
  founder: Overlay<typeof founder>;
  offices: Overlay<typeof offices>;
  members: Overlay<typeof teamMembers>;
}

export interface PartnersOverlay {
  listed: Overlay<typeof listedPartners>;
}

/** Everything one locale translates; areas it hasn't translated yet fall back to English. */
export interface LocaleOverlays {
  products?: ProductsOverlay;
  solutions?: SolutionsOverlay;
  events?: EventsOverlay;
  resolve?: ResolveOverlay;
  company?: CompanyOverlay;
  partners?: PartnersOverlay;
}
