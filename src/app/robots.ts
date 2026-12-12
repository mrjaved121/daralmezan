import type { MetadataRoute } from "next";
import { contact } from "@/config/site";

/**
 * Crawlers used by AI assistants and AI search (ChatGPT, Claude, Perplexity,
 * Gemini, Copilot, Apple, Meta, Amazon, DuckDuckGo, Mistral and others).
 *
 * The first rule below already lets every crawler read the whole site. This
 * list names the AI crawlers as well, so the choice is clear to them and is
 * not lost if somebody adds a "Disallow" line to the general rule later.
 *
 * To keep one of them out, delete its name here and add a new rule for it
 * with `disallow: "/"`.
 */
const aiCrawlers = [
  // OpenAI (ChatGPT)
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  // Anthropic (Claude)
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // Google (Gemini) and Apple (Apple Intelligence)
  "Google-Extended",
  "Applebot-Extended",
  // Meta AI, Amazon, DuckDuckGo, Mistral, Cohere, You.com
  "meta-externalagent",
  "meta-externalfetcher",
  "Amazonbot",
  "DuckAssistBot",
  "MistralAI-User",
  "cohere-ai",
  "YouBot",
  // Common Crawl (its copy of the web is used to train many AI models)
  "CCBot",
  // ByteDance
  "Bytespider",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiCrawlers, allow: "/" },
    ],
    sitemap: `${contact.siteUrl}/sitemap.xml`,
  };
}
