import { COUNTRIES, type CountryCode } from "@/config/countries";
import { LANGUAGES, type LanguageCode } from "@/config/languages";
import type { TranslateFn } from "@/lib/i18n/core";

export function intlLocale(country: CountryCode, lang: LanguageCode): string {
  return `${LANGUAGES[lang].intlTag}-${COUNTRIES[country].region}-u-nu-latn`;
}

export type Formatter = {
  currency: (value: number, opts?: { decimals?: number }) => string;
  currencyShort: (value: number) => string;
  number: (value: number | bigint, opts?: { decimals?: number }) => string;
  percent: (value: number, opts?: { decimals?: number }) => string;
  compact: (value: number, max?: number) => string;
  symbol: string;
  locale: string;
};

type CurrencyShape = { symbol: string; before: boolean; gap: string };

function currencyShape(locale: string, code: string, fallback: string): CurrencyShape {
  try {
    const parts = new Intl.NumberFormat(locale, {
      style: "currency",
      currency: code,
    }).formatToParts(1);

    const markIndex = parts.findIndex((part) => part.type === "currency");
    const numberIndex = parts.findIndex((part) => part.type === "integer");
    if (markIndex < 0 || numberIndex < 0) {
      return { symbol: fallback, before: true, gap: "" };
    }

    const before = markIndex < numberIndex;
    const between = before ? parts[markIndex + 1] : parts[markIndex - 1];
    return {
      symbol: parts[markIndex].value,
      before,
      gap: between?.type === "literal" ? between.value : "",
    };
  } catch {
    return { symbol: fallback, before: true, gap: "" };
  }
}

const SPACED_PERCENT = new Set<LanguageCode>(["de", "fr", "es", "ru"]);

const MYRIAD: Partial<Record<LanguageCode, readonly (readonly [number, string])[]>> = {
  ja: [[1e8, "億"], [1e4, "万"]],
  zh: [[1e8, "亿"], [1e4, "万"]],
};

export function longDate(locale: string, iso: string): string {
  return new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" }).format(new Date(iso));
}

export function createFormatter(
  country: CountryCode,
  lang: LanguageCode,
  t: TranslateFn,
): Formatter {
  const { currency } = COUNTRIES[country];
  const locale = intlLocale(country, lang);

  const useGrouping = lang === "it" ? "always" : undefined;
  const shape = currencyShape(locale, currency.code, currency.symbol);

  const number = (value: number | bigint, opts?: { decimals?: number }) => {
    if (typeof value === "number" && !Number.isFinite(value)) return "—";
    const decimals = opts?.decimals ?? 0;
    if (typeof value === "number" && value !== 0 && Math.abs(value) < 0.5 * 10 ** -decimals) {
      return new Intl.NumberFormat(locale, { useGrouping, notation: "scientific", maximumSignificantDigits: 8 }).format(value);
    }
    return new Intl.NumberFormat(locale, { useGrouping,
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(typeof value === "bigint" ? value : safe(value));
  };

  const withSymbol = (body: string) =>
    body === "—" ? body : shape.before
      ? `${shape.symbol}${shape.gap}${body}`
      : `${body}${shape.gap}${shape.symbol}`;

  return {
    locale,
    symbol: shape.symbol,
    number,
    currency: (value, opts) => {
      if (!Number.isFinite(value)) return "—";
      const decimals = currency.decimals === 0 && (Math.abs(value) >= 100 || Number.isInteger(value)) ? 0 : opts?.decimals ?? currency.decimals;
      return withSymbol(new Intl.NumberFormat(locale, { useGrouping, minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(value));
    },
    currencyShort: (value) => {
      if (!Number.isFinite(value)) return "—";
      const myriad = MYRIAD[lang]?.find(([divisor]) => Math.abs(value) >= divisor);
      if (myriad) return withSymbol(`${new Intl.NumberFormat(locale, { useGrouping, maximumFractionDigits: 2 }).format(value / myriad[0])}${myriad[1]}`);
      const { amount, unitKey } = MYRIAD[lang] ? { amount: value, unitKey: null } : abbreviate(safe(value), country);
      const body = new Intl.NumberFormat(locale, { useGrouping,
        minimumFractionDigits: 0,
        maximumFractionDigits: unitKey ? 2 : 0,
      }).format(amount);
      const unit = unitKey ? ` ${t(unitKey)}` : "";
      return withSymbol(`${body}${unit}`);
    },
    compact: (value, max = 6) => {
      const rounded = Number(value.toFixed(max));
      return number(rounded === 0 ? value : rounded, { decimals: String(rounded).split(".")[1]?.length ?? (rounded === 0 ? max : 0) });
    },
    percent: (value, opts) => {
      if (!Number.isFinite(value)) return "—";
      const body = number(value, { decimals: opts?.decimals ?? 2 });
      return lang === "tr" ? `%${body}` : `${body}${SPACED_PERCENT.has(lang) ? "\u00a0" : ""}%`;
    },
  };
}

function safe(value: number): number {
  return Number.isFinite(value) ? value : 0;
}

function abbreviate(
  value: number,
  country: CountryCode,
): { amount: number; unitKey: string | null } {
  const sign = value < 0 ? -1 : 1;
  const abs = Math.abs(value);
  const steps =
    COUNTRIES[country].numbering === "indian"
      ? ([
          [1e7, "units.crore"],
          [1e5, "units.lakh"],
          [1e3, "units.thousand"],
        ] as const)
      : ([
          [1e9, "units.billion"],
          [1e6, "units.million"],
          [1e3, "units.thousand"],
        ] as const);

  for (const [divisor, unitKey] of steps) {
    if (abs >= divisor) return { amount: (sign * abs) / divisor, unitKey };
  }
  return { amount: sign * abs, unitKey: null };
}
