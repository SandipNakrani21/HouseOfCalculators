import labels from "@/config/calculators/source-labels.json";
import translations from "@/config/calculators/source-translations.json";

export function sourceFor(href: string, language: string): string {
  return (translations as Record<string, Record<string, string>>)[language]?.[href] ?? href;
}

export function sourceLabel(href: string): string {
  const named = (labels as Record<string, string>)[href];
  if (named) return named;
  const url = new URL(href);
  let documentPath = url.pathname + url.search;
  try { documentPath = decodeURIComponent(documentPath); } catch {  }
  return `${url.hostname} — ${documentPath}`;
}
