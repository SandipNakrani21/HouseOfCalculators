"use client";

import { useEffect } from "react";

import { useLocale } from "@/lib/locale-context";
import { registerCatalogueTool } from "@/lib/webmcp";

/** Register on hydration; the full search catalogue loads only when invoked. */
export function WebMCP() {
  const { localeCode, countryCode, country, t, fmt } = useLocale();
  useEffect(() => registerCatalogueTool(document, navigator, async (query, limit, signal) => {
    const [{ allContent }, { search }] = await Promise.all([
      import("@/lib/content"), import("@/lib/search"),
    ]);
    signal?.throwIfAborted();
    const items = allContent({ locale: localeCode, country: countryCode, t,
      calcContext: { countryCode, country, t, fmt } });
    return search(items, query, limit).map(({ title, description, href, section }) => ({
      title, description, url: new URL(href, window.location.origin).href, section,
    }));
  }), [localeCode, countryCode, country, t, fmt]);
  return null;
}
