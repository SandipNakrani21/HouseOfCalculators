"use client";

import { CountryBadge } from "@/components/ui/CountryBadge";
import { Select, type SelectOption } from "@/components/ui/Select";
import { COUNTRIES, COUNTRY_CODES, type CountryCode } from "@/config/countries";
import { useLocale } from "@/lib/locale-context";

export function currencyLabel(code: CountryCode): string {
  const { symbol, code: iso } = COUNTRIES[code].currency;
  return symbol === iso ? iso : `${symbol} ${iso}`;
}

export function countryOptions(
  t: (key: string) => string,
  only?: CountryCode[],
): SelectOption<CountryCode>[] {
  return (only ?? COUNTRY_CODES)
    .map((code) => ({
      value: code,
      label: t(`country.${code}`),
      hint: currencyLabel(code),
      icon: <CountryBadge code={code} />,
    }))
    .sort((a, b) => a.label.localeCompare(b.label));
}

export function CountrySelector({
  only,
  value,
  compact = false,
  flagOnly = false,
  align = "end",
  size = "md",
}: {
  only?: CountryCode[];
  value?: CountryCode;
  compact?: boolean;
  flagOnly?: boolean;
  align?: "start" | "end";
  size?: "sm" | "md" | "lg" | "xl";
}) {
  const { t, countryCode, setCountry } = useLocale();

  return (
    <Select
      variant="pill"
      size={size}
      align={align}
      label={t("header.country")}
      value={value ?? countryCode}
      onChange={setCountry}
      options={countryOptions(t, only)}
      searchable
      searchPlaceholder={t("common.searchCountries")}
      noResults={t("common.noMatches")}
      trigger={(selected) => (
        <>
          {size === "xl" && selected ? (
            <CountryBadge code={selected.value} size="md" />
          ) : (
            selected?.icon
          )}
          <span
            className={`whitespace-nowrap font-semibold text-heading ${
              flagOnly ? "hidden" : compact ? "hidden 2xl:inline" : "inline"
            }`}
          >
            {selected?.label}
          </span>
        </>
      )}
    />
  );
}
