import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

/**
 * Un site qui vend du GEO doit être lisible par les moteurs IA.
 * Les robots des moteurs génératifs sont nommés explicitement pour que l’intention soit claire.
 */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
];

export default function robots(): MetadataRoute.Robots {
  const url = siteUrl();
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_CRAWLERS, allow: "/" },
    ],
    sitemap: `${url}/sitemap.xml`,
  };
}
