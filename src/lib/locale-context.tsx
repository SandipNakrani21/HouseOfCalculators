"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import { COUNTRIES, isCountryCode, type Country, type CountryCode } from "@/config/countries";
import { LANGUAGES, type Language } from "@/config/languages";
import { LOCALES, type Locale, type LocaleCode } from "@/config/locales";
import { createFormatter, type Formatter } from "@/lib/format";
import { readStoredCountry, storeCountry } from "@/lib/preferences";
import { translate, type Dictionary, type TranslateFn } from "@/lib/i18n/core";

export type LocaleValue = {
  locale: Locale;
  localeCode: LocaleCode;
  language: Language;
  dir: "ltr" | "rtl";
  base: string;
  t: TranslateFn;

  country: Country;
  countryCode: CountryCode;
  setCountry: (next: CountryCode) => void;
  countryIsExplicit: boolean;

  fmt: Formatter;
};

const LocaleContext = createContext<LocaleValue | null>(null);

const countryStore = {
  subscribe(onChange: () => void) {
    const handler = () => onChange();
    window.addEventListener("hoc:country", handler);
    return () => window.removeEventListener("hoc:country", handler);
  },
  snapshot(): string | null {
    return readStoredCountry();
  },
  serverSnapshot(): string | null {
    return null;
  },
};

export function LocaleProvider({
  localeCode,
  dictionary,
  forcedCountry,
  children,
}: {
  localeCode: LocaleCode;
  dictionary: Dictionary;
  forcedCountry?: CountryCode;
  children: ReactNode;
}) {
  const stored = useSyncExternalStore(
    countryStore.subscribe,
    countryStore.snapshot,
    countryStore.serverSnapshot,
  );

  const locale = LOCALES[localeCode];

  const countryCode: CountryCode =
    forcedCountry ??
    (stored && isCountryCode(stored) ? stored : locale.defaultCountry);

  const setCountry = useCallback((next: CountryCode) => {
    storeCountry(next);
    window.dispatchEvent(new Event("hoc:country"));
  }, []);

  const value = useMemo<LocaleValue>(() => {
    const t: TranslateFn = (key, params) => translate(dictionary, key, params);
    return {
      locale,
      localeCode,
      language: LANGUAGES[locale.language],
      dir: locale.dir,
      base: `/${locale.path}`,
      t,
      country: COUNTRIES[countryCode],
      countryCode,
      setCountry,
      countryIsExplicit: forcedCountry !== undefined || stored !== null,
      fmt: createFormatter(countryCode, locale.language, t),
    };
  }, [locale, localeCode, dictionary, countryCode, setCountry, forcedCountry, stored]);

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): LocaleValue {
  const value = useContext(LocaleContext);
  if (!value) {
    throw new Error("useLocale must be used inside a <LocaleProvider>");
  }
  return value;
}
