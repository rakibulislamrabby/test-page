import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.productName} by ${siteConfig.name}`,
    short_name: siteConfig.productName,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f7faff",
    theme_color: "#162056",
    icons: [
      {
        src: "/assets/axiler-logo/fav.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
  };
}
