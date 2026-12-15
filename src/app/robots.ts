import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { isIndexingEnabled } from "@/lib/seo";

const BASE_URL = "https://omidshabab.vercel.app";

// AI search + training crawlers we explicitly welcome. The wildcard rule
// below already allows them, this lists them out so the intent is visible
// in robots.txt itself.
const AI_CRAWLERS = [
  "GPTBot",
  "ChatGPT-User",
  "ClaudeBot",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Bytespider",
  "Diffbot",
];

export const dynamic = "force-dynamic";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const host = (await headers()).get("host") ?? undefined;

  if (!isIndexingEnabled(host)) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: AI_CRAWLERS,
        allow: "/",
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}