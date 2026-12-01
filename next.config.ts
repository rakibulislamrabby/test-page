import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

/**
 * Production Amplify builds use a static export and skip `*.server.ts` booking
 * API routes. Graph booking is served by the booking-api Lambda Function URL
 * (`NEXT_PUBLIC_BOOKING_API_BASE`). CI sets `NEXT_PUBLIC_BOOKING_PROVIDER=graph`
 * without baking MS secrets into the static build.
 * `next dev` keeps the Graph booking API so local booking works with .env.local.
 */
export default function config(phase: string): NextConfig {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;
  const hasGraphCredentials = Boolean(
    process.env.MS_TENANT_ID && process.env.MS_CLIENT_ID && process.env.MS_CLIENT_SECRET,
  );
  const bookingProvider =
    process.env.NEXT_PUBLIC_BOOKING_PROVIDER || (hasGraphCredentials ? "graph" : "embed");

  return withNextIntl({
    ...(isDev ? {} : { output: "export" as const }),
    pageExtensions: isDev
      ? ["tsx", "ts", "jsx", "js", "server.ts"]
      : ["tsx", "ts", "jsx", "js"],
    trailingSlash: true,
    basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
    assetPrefix: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
    env: {
      /** `graph` renders the custom scheduler; `embed` keeps the Outlook iframe. */
      NEXT_PUBLIC_BOOKING_PROVIDER: bookingProvider,
    },
    images: {
      unoptimized: true,
      remotePatterns: [
        {
          protocol: "https",
          hostname: "cdn-images-1.medium.com",
        },
        {
          protocol: "https",
          hostname: "miro.medium.com",
        },
      ],
    },
  });
}
