import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export const dynamic = "force-static";

// AI assistants and search crawlers are explicitly welcome: this site wants to
// be findable and quotable when people ask ChatGPT, Claude or Perplexity for
// a developer. See /llms.txt and /llms-full.txt.
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "Meta-ExternalAgent",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...aiCrawlers.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
