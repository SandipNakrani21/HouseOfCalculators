"use client";

import { useReportWebVitals } from "next/web-vitals";

import { ANALYTICS_ON } from "@/config/analytics";
import { getConsentState } from "@/lib/consent-state";

type ReportMetric = Parameters<typeof useReportWebVitals>[0];

const reportMetric: ReportMetric = (metric) => {
  const consent = getConsentState();
  if (!ANALYTICS_ON || !consent.ready || consent.purposes.analytics_storage !== "granted" || !window.gtag) return;

  const url = new URL(metric.navigationURL || window.location.href, window.location.origin);
  if (url.origin !== window.location.origin) return;
  window.gtag("event", "web_vitals", {
    metric_name: metric.name,
    metric_id: metric.id,
    metric_value: metric.value,
    metric_rating: metric.rating,
    navigation_type: metric.navigationType,
    page_location: `${url.origin}${url.pathname}`,
    page_path: url.pathname,
    non_interaction: true,
  });
};

export function WebVitals() {
  useReportWebVitals(reportMetric);
  return null;
}
