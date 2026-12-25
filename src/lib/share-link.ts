import type { CalculatorField, FieldValues } from "@/config/calculators/types";
import { isCountryCode, type CountryCode } from "@/config/countries";
import { calculatorFieldError, resolveFields } from "@/lib/validation";

export const SHARE_COUNTRY_PARAM = "country";

export function buildShareUrl(href: string, values: FieldValues, country?: CountryCode, version?: number): string {
  const url = new URL(href);
  url.search = "";
  url.hash = "";
  const inputs = new URLSearchParams();
  for (const [key, value] of Object.entries(values)) {
    inputs.set(key, String(value));
  }
  if (country) inputs.set(SHARE_COUNTRY_PARAM, country);
  if (version !== undefined) inputs.set("modelVersion", String(version));
  url.hash = `calc=${inputs.toString()}`;
  return url.toString();
}

export type SharedInputs = {
  values: FieldValues;
  country: CountryCode | null;
  obsolete?: boolean;
};

export function readShareQuery(
  search: string,
  fields: CalculatorField[],
  version?: number,
  legacy?: { version: number; fieldAliases: Record<string, string> },
): SharedInputs | null {
  if (!search || search === "?") return null;
  const query = new URLSearchParams(search.startsWith("#calc=") ? search.slice(6) : search);
  if (legacy && version !== undefined && query.get("modelVersion") === String(legacy.version)) {
    let migrated = false;
    for (const [oldName, newName] of Object.entries(legacy.fieldAliases)) {
      if (query.has(oldName) && !query.has(newName) && fields.some(field => field.id === newName)) {
        query.set(newName, query.get(oldName)!);
        query.delete(oldName);
        migrated = true;
      }
    }
    if (migrated) query.set("modelVersion", String(version));
  }
  const requestedCountry = query.get(SHARE_COUNTRY_PARAM);
  const countryCode = requestedCountry && isCountryCode(requestedCountry) ? requestedCountry : "us";
  const oldFieldNames = ["income", "salary", "period", "purchase", "sale", "holding", "balance", "extra", "years", "rate"];
  const hasCalculatorInputs = [...query.keys()].some(key => fields.some(field => field.id === key) || oldFieldNames.includes(key));
  if (version !== undefined && hasCalculatorInputs && query.get("modelVersion") !== String(version)) {
    return { values: {}, country: requestedCountry && isCountryCode(requestedCountry) ? requestedCountry : null, obsolete: true };
  }

  const values: FieldValues = {};
  const selection = Object.fromEntries(fields.filter(f => f.kind === "select").map(f => [f.id, query.get(f.id) ?? f.default]));
  for (const field of resolveFields(fields, selection)) {
    const raw = query.get(field.id);
    if (raw === null) continue;
    const value = parseField(field, raw, countryCode);
    if (value !== undefined) values[field.id] = value;
  }

  const country = query.get(SHARE_COUNTRY_PARAM);
  const shared = { values, country: country && isCountryCode(country) ? country : null };
  return Object.keys(shared.values).length || shared.country ? shared : null;
}

function parseField(field: CalculatorField, raw: string, country: CountryCode): FieldValues[string] | undefined {
  switch (field.kind) {
    case "toggle":
      return raw === "true" ? true : raw === "false" ? false : undefined;
    case "select":
      return field.options?.some((option) => option.value === raw) ? raw : undefined;
    case "text":
      return !calculatorFieldError(field, raw, country) ? raw : undefined;
    default: {
      return !calculatorFieldError(field, raw, country) ? Number(raw) : undefined;
    }
  }
}
