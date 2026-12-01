import { localize } from "@/content/i18n/localize";
import { overlaysFor } from "@/content/i18n/overlays";
import { routing, type Locale } from "@/i18n/routing";

export type ListedPartner = {
  name: string;
  url: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
  description: string;
};

export const listedPartners: ListedPartner[] = [
  {
    name: "Ditech",
    url: "https://ditech.co",
    logo: "/assets/brands/ditech.png",
    logoWidth: 120,
    logoHeight: 36,
    description: "Technology partner for Athena and Axiler Resolve.",
  },
];

export function getListedPartners(locale: Locale = routing.defaultLocale) {
  return localize(listedPartners, locale, overlaysFor((o) => o.partners?.listed));
}
