import type { MetadataRoute } from "next";

// AI assistants and AI search crawlers (ChatGPT, Claude, Gemini, Perplexity...)
// are explicitly welcome, so the site can be read and cited in AI answers.
const aiBots = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  "Google-Extended",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot-Extended",
  "CCBot",
];

const disallow = ["/site/", "/image/users/*/ftp/", "/api/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      ...aiBots.map((userAgent) => ({ userAgent, allow: "/", disallow })),
    ],
    sitemap: "https://www.gintz.co.il/sitemap.xml",
  };
}
