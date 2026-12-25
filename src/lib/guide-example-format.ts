export function formatGuideExample(value: string, locale: string): string {
  if (/^\d+%$/.test(value)) return new Intl.NumberFormat(locale, { style: "percent" }).format(parseInt(value, 10) / 100);
  return value.replace(/\d+(?:,\d{3})*(?:\.\d+)?/g, token => {
    const decimals = token.split(".")[1]?.length ?? 0;
    return new Intl.NumberFormat(locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
      useGrouping: token.includes(","),
    }).format(Number(token.replaceAll(",", "")));
  });
}
