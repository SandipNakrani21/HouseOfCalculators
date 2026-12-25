/** Localize the ASCII numeric literals in authored examples, not prose or inputs. */
export function formatGuideExample(value: string, locale: string): string {
  // "25%" is "%25" in Turkish and "25 %" in German.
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
