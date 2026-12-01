import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import "./globals.css";
import { AgenticBackground } from "@/components/AgenticBackground";
import { CookieConsent } from "@/components/CookieConsent";
import { InlineScript } from "@/components/InlineScript";
import { ScrollToTop } from "@/components/ScrollToTop";
import { ZoomInfoTracking } from "@/components/ZoomInfoTracking";
import { siteConfig } from "@/lib/site";
import { announcementBootScript, siteAnnouncement } from "@/content/announcement";
import { getClientMessages } from "@/i18n/client-messages";
import { routing } from "@/i18n/routing";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | Athena by ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.productName,
  authors: [{ name: siteConfig.legalName, url: siteConfig.url }],
  creator: siteConfig.legalName,
  publisher: siteConfig.legalName,
  category: "technology",
  keywords: [
    "application security",
    "AppSec",
    "agentic security",
    "WAF",
    "SAST",
    "DAST",
    "API security",
    // MCP: restore when SHOW_MCP_SECURITY is true
    // "MCP security",
    "cloud security",
    "ASPM",
    "vulnerability triage",
    "cross-context triage",
    "Axiler Resolve",
    "Athena",
  ],
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: siteConfig.ogImageWidth,
        height: siteConfig.ogImageHeight,
        alt: `${siteConfig.productName} by ${siteConfig.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: {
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
  alternates: {
    canonical: "/",
    types: {
      "application/llms-txt": "/llms.txt",
    },
  },
  icons: {
    icon: "/assets/axiler-logo/fav.png",
    apple: "/assets/axiler-logo/fav.png",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = routing.defaultLocale;
  const messages = await getClientMessages(locale);

  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <InlineScript html={announcementBootScript(siteAnnouncement)} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,500;6..72,600;6..72,700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Geist+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs.txt" />
      </head>
      <body suppressHydrationWarning>
        <AgenticBackground />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <div className="site-shell">{children}</div>
        </NextIntlClientProvider>
        <CookieConsent />
        <ScrollToTop />
        <ZoomInfoTracking />
      </body>
    </html>
  );
}
