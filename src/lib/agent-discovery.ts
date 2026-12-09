import { SITE_ORIGIN } from "@/config/site";
import { DEFAULT_LOCALE, LOCALES, type LocaleCode } from "@/config/locales";

/** Explicit Markdown preference; normal browsers and RSC requests keep HTML. */
export function prefersMarkdown(accept: string | null): boolean {
  const quality = (type: string) => Math.max(0, ...(accept ?? "").split(",").flatMap(part => {
    const [media, ...parameters] = part.trim().toLowerCase().split(";");
    if (media !== type) return [];
    const q = parameters.map(p => p.trim()).find(p => p.startsWith("q="));
    const value = q ? Number(q.slice(2)) : 1;
    return [Number.isFinite(value) && value >= 0 && value <= 1 ? value : 0];
  }));
  return quality("text/markdown") > 0 && quality("text/markdown") >= quality("text/html");
}

export function agentLinks(locale: LocaleCode = DEFAULT_LOCALE, markdown = false): string {
  const base = "/" + LOCALES[locale].path;
  return (markdown ? '<' + SITE_ORIGIN + base + '>; rel="canonical", ' : '') + '<' + base + '/llms.txt>; rel="describedby"; type="text/plain", <' + base + '/index.md>; rel="alternate"; type="text/markdown", </sitemap.xml>; rel="sitemap"; type="application/xml", </.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"';
}
