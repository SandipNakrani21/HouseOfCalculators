import labels from "@/config/calculators/source-labels.json";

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
