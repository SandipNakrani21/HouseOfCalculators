export type Dictionary = Record<string, string>;

export type TranslateFn = (
  key: string,
  params?: Record<string, string | number>,
) => string;

export function translate(
  dict: Dictionary,
  key: string,
  params?: Record<string, string | number>,
): string {
  const template = dict[key] ?? key;
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in params ? String(params[name]) : match,
  );
}

export function unitName(t: TranslateFn, labelKey: string, plural = false): string {
  if (!plural) return t(labelKey);
  const pluralKey = `${labelKey}.plural`;
  const value = t(pluralKey);
  return value === pluralKey ? t(labelKey) : value;
}

const pluralRules = new Map<string, Intl.PluralRules>();

export function plural(
  t: TranslateFn,
  locale: string,
  key: string,
  count: number,
  opts: { display?: string; decimals?: number; params?: Record<string, string | number> } = {},
): string {
  const decimals = opts.decimals ?? 0;
  const cacheKey = `${locale}|${decimals}`;
  let rules = pluralRules.get(cacheKey);
  if (!rules) {
    rules = new Intl.PluralRules(locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    pluralRules.set(cacheKey, rules);
  }
  const params = { ...opts.params, count: opts.display ?? count };
  const exact = `${key}.${rules.select(count)}`;
  const text = t(exact, params);
  return text === exact ? t(`${key}.other`, params) : text;
}
