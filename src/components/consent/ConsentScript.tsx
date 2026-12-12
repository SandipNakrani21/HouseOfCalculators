import { ANALYTICS_ON } from "@/config/analytics";
import { CONSENT_COOKIE, CONSENT_LIFETIME_MS, CONSENT_VERSION } from "@/lib/preferences";

/** Hide the server-rendered notice before paint only for a valid saved choice.
 * This never grants consent or loads analytics; AnalyticsConsent owns that. */
export function ConsentBootstrap() {
  if (!ANALYTICS_ON) return null;
  const source = `(()=>{try{const entry=document.cookie.split('; ').find(value=>value.startsWith(${JSON.stringify(CONSENT_COOKIE + "=")}));const record=JSON.parse(entry?decodeURIComponent(entry.slice(${CONSENT_COOKIE.length + 1})):"null");const now=Date.now();const known=record&&record.version===${CONSENT_VERSION}&&record.scope==="outside-tcf"&&["granted","denied"].includes(record.choice)&&Number.isFinite(record.at)&&record.at<=now&&now-record.at<=${CONSENT_LIFETIME_MS};document.documentElement.toggleAttribute("data-consent-known",Boolean(known));}catch{document.documentElement.removeAttribute("data-consent-known");}})();`;
  return <script id="consent-notice-bootstrap" dangerouslySetInnerHTML={{ __html: source }} />;
}

/**
 * Google Consent Mode v2 defaults, set before the advertising script loads.
 *
 * Set the defaults before the optional Analytics loader runs.
 */
export function ConsentScript() {
  if (!ANALYTICS_ON) return null;

  const source = `
(function () {
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  // Denied until the visitor says otherwise. Defaulting the other way would
  // be the whole point of a consent banner missed.
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    wait_for_update: 500
  });

})();
`.trim();

  return <script dangerouslySetInnerHTML={{ __html: source }} />;
}
