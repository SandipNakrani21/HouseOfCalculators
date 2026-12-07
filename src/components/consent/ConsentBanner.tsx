"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Modal } from "@/components/ui/Modal";
import { ANALYTICS_ON } from "@/config/analytics";
import { clearAnalyticsCookies, publishConsent, useConsentState } from "@/lib/consent-state";
import { useLocale } from "@/lib/locale-context";
import { CONSENT_LIFETIME_MS, readConsentRecord, storeConsent, type ConsentChoice } from "@/lib/preferences";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const ANALYTICS_CHOICE_EVENT = "hoc:analytics-choice";
const subscribeHydration = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

/** The same save path is used by the first-visit notice and footer controls. */
function AnalyticsChoices({ onChoiceSaved }: { onChoiceSaved?: () => void }) {
  const { t } = useLocale();
  const consent = useConsentState();
  const [failed, setFailed] = useState(false);
  const choose = (choice: ConsentChoice) => {
    storeConsent(choice);
    window.dispatchEvent(new Event(ANALYTICS_CHOICE_EVENT));
    const saved = readConsentRecord()?.choice === choice;
    setFailed(!saved);
    if (saved) onChoiceSaved?.();
  };
  return <>
    <div className="flex flex-wrap gap-3">
      <button type="button" className="btn btn-outline btn-md" aria-pressed={consent.ready && consent.purposes.analytics_storage === "denied"} onClick={() => choose("denied")}>{t("consent.rejectWithStats")}</button>
      <button type="button" className="btn btn-outline btn-md" aria-pressed={consent.ready && consent.purposes.analytics_storage === "granted"} onClick={() => choose("granted")}>{t("consent.acceptWithStats")}</button>
    </div>
    {failed ? <p role="alert" className="mt-3 text-sm text-muted">{t("consent.saveFailed")}</p> : null}
  </>;
}

/** Non-modal: calculators stay usable while the visitor makes a choice. */
export function FirstVisitConsent() {
  const { t, locale } = useLocale();
  const consent = useConsentState();
  const hydrated = useSyncExternalStore(subscribeHydration, clientSnapshot, serverSnapshot);
  if (!ANALYTICS_ON || !hydrated || consent.ready) return null;
  return <aside aria-label={t("legal.cookies.analytics.title")} data-print-exclude className="card fixed bottom-4 left-4 right-4 z-40 max-h-[calc(100dvh-2rem)] overflow-y-auto p-5 sm:right-auto sm:w-96">
    <h2 className="text-h3 font-semibold text-heading">{t("legal.cookies.analytics.title")}</h2>
    <p className="my-3 text-sm text-muted">{t("legal.cookies.analytics.1")}</p>
    <AnalyticsChoices />
    <Link className="mt-3 inline-block text-sm text-primary underline" href={`/${locale.path}/cookies`}>{t("consent.learnMore")}</Link>
  </aside>;
}

export function AnalyticsConsent() {
  useEffect(() => {
    // Expire the retired advertising preference; it no longer controls any tag.
    try { document.cookie = "hoc_adsterra_v1=; path=/; max-age=0; samesite=lax"; }
    catch { /* Browser storage can be disabled; analytics still fails closed. */ }
    if (!ANALYTICS_ON) return;
    let timer: number | undefined;
    const refresh = () => {
      window.clearTimeout(timer);
      const record = readConsentRecord();
      const analytics = record?.choice ?? "denied";
      const purposes = {
        ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: analytics,
      } as const;
      window.gtag?.("consent", "update", purposes);
      publishConsent(purposes, Boolean(record));
      if (analytics === "denied") clearAnalyticsCookies();
      if (record) {
        const remaining = record.at + CONSENT_LIFETIME_MS - Date.now() + 1;
        timer = window.setTimeout(refresh, Math.min(remaining, 2_147_483_647));
      }
    };
    refresh();
    window.addEventListener(ANALYTICS_CHOICE_EVENT, refresh);
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(ANALYTICS_CHOICE_EVENT, refresh);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return null;
}

export function PrivacyChoices({ className = "" }: { className?: string }) {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const label = t("consent.manage");
  if (!ANALYTICS_ON) return null;
  return <>
    <button type="button" className={className} onClick={() => setOpen(true)}>{label}</button>
    <Modal open={open} onClose={() => setOpen(false)} label={label} title={label} closeLabel={t("common.close")}>
      <section className="text-sm text-muted">
        <h3 className="font-semibold text-heading">{t("legal.cookies.analytics.title")}</h3>
        <p className="my-3">{t("legal.cookies.analytics.1")}</p>
        <AnalyticsChoices onChoiceSaved={() => setOpen(false)} />
      </section>
    </Modal>
  </>;
}
