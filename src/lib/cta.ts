import type { LocaleCode } from "@/config/locales";
import type { TranslateFn } from "@/lib/i18n/core";
import { sectionPath } from "@/lib/routes";

export function calculatorsCta(t: TranslateFn, locale: LocaleCode) {
  return {
    title: t("home.cta.title"),
    body: t("home.cta.body"),
    cta: t("home.cta.button"),
    href: sectionPath(locale, "calculators"),
  };
}
