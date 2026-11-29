import type { Metadata } from "next";

export const SITE_CONFIG = {
  name: "PIXELS",
  legalName: "PIXELS Digital Engineering & Creative Studio",
  tagline: "BUILDING WITH PRECISION. DELIVERING WITH CONFIDENCE.",
  description:
    "PIXELS is a brutalist-geometric digital design and software engineering studio building high-performance web platforms, mobile applications, and distinctive brand identities.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://pixels-studio.vercel.app",
  email: "PIXLES.INQUIRY@GMAIL.COM",
  phones: ["+201017244898", "+201011654789"] as const,
  locale: "en_US",
  themeColor: "#69984b",
  canvasColor: "#F4F4F2",
} as const;

export function buildRootMetadata(): Metadata {
  const baseUrl = new URL(SITE_CONFIG.url);

  return {
    metadataBase: baseUrl,
    title: {
      default: "PIXELS — Digital Engineering & Creative Architectural Studio",
      template: "%s | PIXELS Studio",
    },
    description: SITE_CONFIG.description,
    applicationName: SITE_CONFIG.name,
    keywords: [
      "PIXELS Studio",
      "Digital Engineering Studio",
      "Brutalist Geometric Design",
      "Next.js Enterprise Architecture",
      "Web Application Development",
      "Mobile App Development",
      "UI/UX Design Systems",
      "Brand Identity & Strategy",
      "Creative Engineering Agency",
    ],
    authors: [{ name: SITE_CONFIG.legalName, url: SITE_CONFIG.url }],
    creator: SITE_CONFIG.legalName,
    publisher: SITE_CONFIG.legalName,
    manifest: "/manifest.webmanifest",
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: [
        { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
      ],
    },
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      locale: SITE_CONFIG.locale,
      url: SITE_CONFIG.url,
      siteName: SITE_CONFIG.legalName,
      title: "PIXELS — Building With Precision. Delivering With Confidence.",
      description: SITE_CONFIG.description,
    },
    twitter: {
      card: "summary_large_image",
      title: "PIXELS — Digital Engineering & Creative Studio",
      description: SITE_CONFIG.description,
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
  };
}

export function buildStructuredDataJson(): string {
  const payload = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_CONFIG.url}/#organization`,
        name: SITE_CONFIG.legalName,
        alternateName: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
        logo: `${SITE_CONFIG.url}/icon-512.png`,
        image: `${SITE_CONFIG.url}/og-image.png`,
        description: SITE_CONFIG.description,
        email: SITE_CONFIG.email,
        telephone: SITE_CONFIG.phones[0],
        contactPoint: SITE_CONFIG.phones.map((telephone, idx) => ({
          "@type": "ContactPoint",
          telephone,
          email: SITE_CONFIG.email,
          contactType: idx === 0 ? "engineering inquiry" : "project operations",
          availableLanguage: ["English", "Arabic"],
        })),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_CONFIG.url}/#website`,
        url: SITE_CONFIG.url,
        name: SITE_CONFIG.legalName,
        description: SITE_CONFIG.description,
        publisher: {
          "@id": `${SITE_CONFIG.url}/#organization`,
        },
        inLanguage: "en-US",
      },
    ],
  };

  return JSON.stringify(payload).replace(/</g, "\\u003c");
}
