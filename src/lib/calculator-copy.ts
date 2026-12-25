import type { CalcContext, CalculatorDef } from "@/config/calculators/types";
import { COUNTRIES, type CountryCode } from "@/config/countries";
import type { LanguageCode } from "@/config/languages";
import { createFormatter } from "@/lib/format";
import type { TranslateFn } from "@/lib/i18n/core";

export function calculatorCopy(
  calculator: Pick<CalculatorDef, "titleKey" | "descKey" | "params">,
  t: TranslateFn,
  country: CountryCode,
  language: LanguageCode,
): { title: string; description: string } {
  const context: CalcContext = {
    countryCode: country,
    country: COUNTRIES[country],
    t,
    fmt: createFormatter(country, language, t),
  };
  const params = calculator.params?.(context);
  return {
    title: t(calculator.titleKey, params),
    description: t(calculator.descKey, params),
  };
}
