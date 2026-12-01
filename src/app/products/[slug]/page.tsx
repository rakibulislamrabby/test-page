import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { StaticRedirect } from "@/components/StaticRedirect";
import { ProductPageV2 } from "@/components/v2-component/products/ProductPageV2";
import { getProductPageMeta } from "@/content/page-builders";
import { getProductLanding } from "@/content/product-landing";
import { getProduct, products } from "@/content/products-data";
import { readLocale, type LocaleParams } from "@/i18n/params";
import { localePath } from "@/i18n/routing";
import { buildPageMetadata, productJsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { productSlugRedirects } from "@/lib/static-redirects";

interface ProductPageProps {
  params: LocaleParams<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return [
    ...products.map((product) => ({ slug: product.slug })),
    ...Object.keys(productSlugRedirects).map((slug) => ({ slug })),
  ];
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const locale = await readLocale(params);
  const redirectedSlug = productSlugRedirects[slug];
  if (redirectedSlug) {
    return {
      title: "Redirecting…",
      robots: { index: false, follow: true },
    };
  }

  const product = getProduct(slug, locale);
  if (!product) return { title: "Product Not Found" };
  const meta = getProductPageMeta(product);
  const landing = getProductLanding(slug, locale);

  return buildPageMetadata({
    title: meta.title,
    description: meta.description,
    path: `/products/${product.slug}`,
    ogImage: landing?.heroImage,
    locale,
    keywords: [
      product.name,
      product.marketingName,
      "agentic security",
      "AppSec",
      "Axiler",
      "Athena",
    ],
  });
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const locale = await readLocale(params);
  const redirectedSlug = productSlugRedirects[slug];
  if (redirectedSlug) {
    return (
      <StaticRedirect
        href={localePath(locale, `/products/${redirectedSlug}`)}
        label={`Athena ${redirectedSlug}`}
      />
    );
  }

  const product = getProduct(slug, locale);
  if (!product) notFound();

  const landing = getProductLanding(slug, locale);
  if (!landing) notFound();

  return (
    <>
      <JsonLd
        data={{
          ...productJsonLd(product),
          image: landing.heroImage ? absoluteUrl(landing.heroImage) : undefined,
        }}
      />
      <ProductPageV2 product={product} content={landing} locale={locale} />
    </>
  );
}
