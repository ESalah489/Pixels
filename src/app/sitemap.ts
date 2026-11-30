import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/utils/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: SITE_CONFIG.url,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        `${SITE_CONFIG.url}/og-image.png`,
        `${SITE_CONFIG.url}/images/hero-pixels.jpg`,
      ],
    },
    {
      url: `${SITE_CONFIG.url}/privacy-policy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_CONFIG.url}/terms`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
