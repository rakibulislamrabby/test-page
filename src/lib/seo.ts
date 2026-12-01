import type { Metadata } from "next";
import {
  isEnglishOnly,
  languageAlternates,
  localeOptions,
  localePath,
  routing,
  type Locale,
} from "@/i18n/routing";
import { absoluteUrl, siteConfig } from "./site";

const titleBrand = `Athena by ${siteConfig.name}`;

export function formatPageTitle(title: string): string {
  return `${title} | ${titleBrand}`;
}

type PageMetadataInput = {
  title: string;
  description: string;
  /** English path; it is prefixed for `locale` automatically. */
  path?: string;
  ogImage?: string;
  noIndex?: boolean;
  keywords?: string[];
  /** Use for the home page or any route that needs an exact browser title */
  absolute?: boolean;
  locale?: Locale;
};

export function buildPageMetadata({
  title,
  description,
  path = "",
  ogImage,
  noIndex = false,
  keywords,
  absolute = false,
  locale = routing.defaultLocale,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(localePath(locale, path || "/"));
  const image = absoluteUrl(ogImage ?? siteConfig.ogImage);
  const languages =
    noIndex || isEnglishOnly(path || "/") ? undefined : languageAlternates(path || "/");
  const displayTitle = absolute ? title : formatPageTitle(title);

  return {
    title: absolute ? { absolute: title } : title,
    description: description || siteConfig.description,
    keywords,
    alternates: {
      canonical: url,
      ...(languages
        ? {
            languages: Object.fromEntries(
              Object.entries(languages).map(([lang, href]) => [lang, absoluteUrl(href)]),
            ),
          }
        : {}),
    },
    openGraph: {
      title: displayTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: localeOptions[locale].ogLocale,
      type: "website",
      images: [
        {
          url: image,
          width: siteConfig.ogImageWidth,
          height: siteConfig.ogImageHeight,
          alt: titleBrand,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: displayTitle,
      description,
      images: [image],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.legalName,
    url: siteConfig.url,
    logo: absoluteUrl(siteConfig.ogImage),
    email: siteConfig.email,
    sameAs: [] as string[],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: titleBrand,
    url: siteConfig.url,
    description: siteConfig.description,
    publisher: {
      "@type": "Organization",
      name: siteConfig.legalName,
    },
  };
}

export function softwareApplicationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteConfig.productName,
    applicationCategory: "SecurityApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      description: "Contact for enterprise pricing",
    },
    description: siteConfig.description,
    url: siteConfig.url,
    provider: {
      "@type": "Organization",
      name: siteConfig.legalName,
    },
  };
}

export function productJsonLd(product: {
  name: string;
  description: string;
  slug: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    url: absoluteUrl(`/products/${product.slug}`),
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
    },
    category: "Application Security Software",
  };
}
