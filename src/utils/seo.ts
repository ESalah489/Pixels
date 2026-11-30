import type { Metadata } from "next";

function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.startsWith("http")
      ? process.env.NEXT_PUBLIC_SITE_URL
      : `https://${process.env.NEXT_PUBLIC_SITE_URL}`;
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "https://pixelstechbeta.vercel.app";
}

export const SITE_CONFIG = {
  name: "PIXELS TECH",
  legalName: "PIXELS TECH Digital Engineering & Technology Studio",
  tagline: "BUILDING WITH PRECISION. DELIVERING WITH CONFIDENCE.",
  description:
    "PIXELS TECH is a digital software and technology house building custom websites, web & mobile apps, e-commerce platforms, UI/UX design and brand identities for businesses.",
  url: resolveSiteUrl(),
  email: "PIXLES.INQUIRY@GMAIL.COM",
  phones: ["+201017244898", "+201011654789"] as const,
  locale: "en_US",
  themeColor: "#69984b",
  canvasColor: "#F4F4F2",
  foundingYear: "2026",
} as const;

/** High-intent English and Arabic software engineering keywords targeting Egypt & MENA. */
const SEO_KEYWORDS: readonly string[] = [
  "PIXELS",
  "software house Egypt",
  "software development company Egypt",
  "web development company Egypt",
  "mobile app development Egypt",
  "UI/UX design agency Egypt",
  "software house in Egypt",
  "Next.js development company Egypt",
  "custom software development",
  "e-commerce development MENA",
  "brand identity design",
  "full-stack engineering studio",
  "شركة برمجة في مصر",
  "شركة تطوير مواقع في مصر",
  "تصميم وتطوير تطبيقات الموبايل مصر",
  "أفضل شركة برمجة وتطوير برمجيات في مصر",
  "تصميم مواقع إلكترونية في مصر والخليج",
  "شركة تصميم هوية تجارية وUI UX",
  "شركات تطوير البرمجيات في الوطن العربي",
  "تطوير متاجر إلكترونية مصر والسعودية",
];

export function buildRootMetadata(): Metadata {
  const baseUrl = new URL(SITE_CONFIG.url);
  const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
  const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;

  return {
    metadataBase: baseUrl,
    title: {
      default: "PIXELS TECH | Digital Engineering & Software Studio",
      template: "%s | PIXELS TECH",
    },
    description: SITE_CONFIG.description,
    applicationName: SITE_CONFIG.name,
    keywords: [...SEO_KEYWORDS],
    authors: [{ name: SITE_CONFIG.legalName, url: SITE_CONFIG.url }],
    creator: SITE_CONFIG.legalName,
    publisher: SITE_CONFIG.legalName,
    category: "technology",
    referrer: "origin-when-cross-origin",
    manifest: "/manifest.webmanifest",
    alternates: {
      canonical: "/",
      languages: {
        "en-US": "/",
        "x-default": "/",
      },
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    },
    openGraph: {
      type: "website",
      locale: SITE_CONFIG.locale,
      url: SITE_CONFIG.url,
      siteName: SITE_CONFIG.name,
      title: "PIXELS TECH — Digital Engineering & Software Studio",
      description: SITE_CONFIG.description,
      images: [
        {
          url: `${SITE_CONFIG.url}/og-image.png`,
          secureUrl: `${SITE_CONFIG.url}/og-image.png`,
          width: 1200,
          height: 630,
          alt: "PIXELS TECH — Digital Engineering & Technology Studio",
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "PIXELS TECH — Digital Engineering & Software Studio",
      description: SITE_CONFIG.description,
      images: [`${SITE_CONFIG.url}/og-image.png`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    verification: {
      ...(googleVerification ? { google: googleVerification } : {}),
      ...(bingVerification ? { other: { "msvalidate.01": bingVerification } } : {}),
    },
    other: {
      language: "English",
    },
  };
}
