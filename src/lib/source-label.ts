import labels from "@/config/calculators/source-labels.json";
import translations from "@/config/calculators/source-translations.json";

/** The same official page in the reader's language, where the publisher has one. */
export function sourceFor(href: string, language: string): string {
  return (translations as Record<string, Record<string, string>>)[language]?.[href] ?? href;
}

/** Primary document identities stay in their source language; never invent a title. */
export function sourceLabel(href: string): string {
  const named = (labels as Record<string, string>)[href];
  if (named) return named;
  const url = new URL(href);
  // Unverified references still expose their exact document path instead of an
  // indistinguishable hostname. This is not presented as a verified document title.
  let documentPath = url.pathname + url.search;
  try { documentPath = decodeURIComponent(documentPath); } catch { /* Keep the encoded identifier if malformed. */ }
  return `${url.hostname} — ${documentPath}`;
}
