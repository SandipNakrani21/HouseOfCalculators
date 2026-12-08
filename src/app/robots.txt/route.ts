import { absoluteUrl } from "@/lib/routes";
export const dynamic = "force-static";
const AGENTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "Bingbot"];
export function GET(): Response {
  const body = [
    "# Search and AI answer use are permitted; training preference is not declared here.",
    "User-agent: *", "Content-Signal: search=yes, ai-input=yes", "Allow: /", "Disallow: /api/", "",
    ...AGENTS.map(agent => "User-agent: " + agent), "Allow: /", "Disallow: /api/", "",
    "Sitemap: " + absoluteUrl("/sitemap.xml"), "Host: " + absoluteUrl("/"), "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
