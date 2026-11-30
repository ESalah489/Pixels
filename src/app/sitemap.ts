import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/utils/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_CONFIG.url,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_CONFIG.url}/privacy-policy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_CONFIG.url}/terms`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
