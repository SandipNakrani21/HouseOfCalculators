"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { ANALYTICS_ON, GA_MEASUREMENT_ID } from "@/config/analytics";
import { clearAnalyticsCookies, useConsentState } from "@/lib/consent-state";
import { WebVitals } from "@/components/consent/WebVitals";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export function Analytics() {
  const pathname = usePathname();
  const consent = useConsentState();
  const allowed = consent.ready && consent.purposes.analytics_storage === "granted";

  useEffect(() => {
    if (!ANALYTICS_ON || !allowed) return;
    if (document.getElementById("ga-loader")) return;
    window.dataLayer = window.dataLayer ?? [];
    window.gtag =
      window.gtag ??
      function gtag() {
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer!.push(arguments);
      };
    window.gtag("js", new Date());
    window.gtag("set", { page_location: cleanLocation(), page_referrer: cleanReferrer() });
    const fromChatGPT = new URLSearchParams(window.location.search).get("utm_source") === "chatgpt.com";
    window.gtag("config", GA_MEASUREMENT_ID, {
      send_page_view: false, page_location: cleanLocation(), page_referrer: cleanReferrer(),
      allow_google_signals: false, allow_ad_personalization_signals: false,
      ...(fromChatGPT ? { campaign_source: "chatgpt.com", campaign_medium: "referral" } : {}),
    });
    const script = document.createElement("script");
    script.id = "ga-loader";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);
  }, [allowed]);

  useEffect(() => {
    if (!ANALYTICS_ON || !window.gtag) return;
    (window as unknown as Record<string, unknown>)[`ga-disable-${GA_MEASUREMENT_ID}`] = !allowed;
    if (!allowed) { clearAnalyticsCookies(); return; }
    const location = cleanLocation();
    window.gtag("set", { page_location: location, page_referrer: cleanReferrer() });
    window.gtag("event", "page_view", { page_location: location, page_referrer: cleanReferrer(), page_path: pathname, page_title: document.title });
  }, [pathname, allowed]);

  return ANALYTICS_ON && typeof window !== "undefined" && typeof window.PerformanceObserver !== "undefined" ? <WebVitals /> : null;
}

function cleanLocation(): string {
  return `${window.location.origin}${window.location.pathname}`;
}

function cleanReferrer(): string {
  try {
    const url = new URL(document.referrer);
    return `${url.origin}${url.pathname}`;
  } catch { return ""; }
}
