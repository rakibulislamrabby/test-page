import type { MetadataRoute } from "next";
import { isEnglishOnly, languageAlternates, localePath, routing } from "@/i18n/routing";
import { absoluteUrl, publicRoutes } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return publicRoutes.flatMap((route) => {
    const entry = {
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    };
    if (isEnglishOnly(route.path)) return [{ url: absoluteUrl(route.path), ...entry }];

    const alternates = {
      languages: Object.fromEntries(
        Object.entries(languageAlternates(route.path)).map(([lang, path]) => [lang, absoluteUrl(path)]),
      ),
    };
    return routing.locales.map((locale) => ({
      url: absoluteUrl(localePath(locale, route.path)),
      ...entry,
      alternates,
    }));
  });
}
