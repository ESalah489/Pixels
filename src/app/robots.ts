import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/utils/seo";

const SEARCH_ENGINE_BOTS = [
  "Googlebot",
  "Googlebot-Image",
  "Bingbot",
  "Applebot",
  "DuckDuckBot",
  "YandexBot",
  "Slurp",
] as const;

const AI_CRAWLER_BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "Google-Extended",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "Applebot-Extended",
  "cohere-ai",
  "CCBot",
  "Amazonbot",
  "meta-externalagent",
] as const;

const OPEN_RULE = {
  allow: ["/", "/llms.txt"],
  disallow: ["/api/"],
};

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", ...OPEN_RULE },
      { userAgent: [...SEARCH_ENGINE_BOTS], ...OPEN_RULE },
      { userAgent: [...AI_CRAWLER_BOTS], ...OPEN_RULE },
    ],
    sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
    host: SITE_CONFIG.url,
  };
}
