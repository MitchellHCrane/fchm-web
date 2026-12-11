/**
 * robots.txt for every host. `User-agent: *` already allows everything, but
 * the search + AI crawlers are also named explicitly so the intent is
 * unambiguous (and so a future blanket Disallow can't silently drop them from
 * Google AI Overviews, ChatGPT search, Gemini, Perplexity, Claude or Copilot).
 */
const ALLOWED_CRAWLERS = [
  "Googlebot",
  "Google-Extended", // Gemini / AI Overviews grounding
  "Bingbot", // Bing + Microsoft Copilot (and ChatGPT search's Bing index)
  "OAI-SearchBot", // ChatGPT search
  "ChatGPT-User", // ChatGPT browsing on a user's behalf
  "GPTBot",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Applebot",
  "Applebot-Extended",
  "DuckAssistBot",
];

export function buildRobotsTxt(opts: { sitemapUrl: string; noindex?: boolean }): string {
  if (opts.noindex) return "User-agent: *\nDisallow: /\n";
  const named = ALLOWED_CRAWLERS.map((ua) => `User-agent: ${ua}\nAllow: /\n`).join("\n");
  return `${named}\nUser-agent: *\nAllow: /\n\nSitemap: ${opts.sitemapUrl}\n`;
}
