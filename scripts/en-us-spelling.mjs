import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const BASE = join(ROOT, "src/lib/i18n/dictionaries/en.json");
export const EN_US_FILE = join(ROOT, "src/lib/i18n/dictionaries/regional/en-US.json");

const RULES = [
  [/\b(kilo|centi|milli|micro|nano)?metre(s?)\b/g, "$1meter$2"],
  [/\b(milli|centi|deci)?litre(s?)\b/g, "$1liter$2"],
  [/\bcolour/g, "color"],
  [/\borganis(e|ed|es|ing|ation)\b/g, "organiz$1"],
  [/\bamortis(e|ed|es|ing|ation)\b/g, "amortiz$1"],
  [/\bcentre(s?)\b/g, "center$1"],
  [/\bcheque(s?)\b/g, "check$1"],
  [/\bmaths\b/g, "math"],
  [/\btyre(s?)\b/g, "tire$1"],
  [/\bmodell(ed|ing)\b/g, "model$1"],
  [/\blabell(ed|ing)\b/g, "label$1"],
  [/\boptimis(e|ed|es|ing|ation)\b/g, "optimiz$1"],
  [/\brecognis(e|ed|es|ing|able)\b/g, "recogniz$1"],
  [/\bpersonalis(e|ed|es|ing|ation)\b/g, "personaliz$1"],
  [/\bannualis(e|ed|es|ing|ation)\b/g, "annualiz$1"],
  [/\bitemis(e|ed|es|ing|ation)\b/g, "itemiz$1"],
  [/\bhonour(s?)\b/g, "honor$1"],
  [/\blabour\b/g, "labor"],
  [/\bfavour\b/g, "favor"],
  [/\bper cent\b/g, "percent"],
  [/\bjudgement\b/g, "judgment"],
  [/\binstalment(s?)\b/g, "installment$1"],
  [/\badvert(s?)\b/g, "ad$1"],
  [/\benquir(y|ies)\b/g, "inquir$1"],
  [/\bfortnight\b/g, "two weeks"],
  [/\bdependant(s?)\b/g, "dependent$1"],
  [/\bspanner(s?)\b/g, "wrench$1"],
  [/\bthe tin\b/g, "the can"],
  [/\btowards\b/g, "toward"],
  [/\btrade marks\b/g, "trademarks"],
];

export const WHOLE = {
  "unit.weight.tonne": "Metric ton",
  "unit.weight.tonne.plural": "Metric tons",
  "seo.descriptionSuffix": "Free and private, set up for US users by default.",
};

const capitalise = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export function americanise(value) {
  let out = value;
  for (const [pattern, replacement] of RULES) {
    out = out.replace(new RegExp(pattern.source, "gi"), (match) => {
      const converted = match.toLowerCase().replace(new RegExp(pattern.source), replacement);
      return match[0] === match[0].toUpperCase() ? capitalise(converted) : converted;
    });
  }
  return out;
}

export function buildEnUs() {
  const en = JSON.parse(readFileSync(BASE, "utf8"));
  const overrides = {};
  for (const [key, value] of Object.entries(en)) {
    if (key in WHOLE) {
      overrides[key] = WHOLE[key];
      continue;
    }
    const us = americanise(value);
    if (us !== value) overrides[key] = us;
  }
  return overrides;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const overrides = buildEnUs();
  mkdirSync(dirname(EN_US_FILE), { recursive: true });
  writeFileSync(EN_US_FILE, JSON.stringify(overrides, null, 2) + "\n");
  console.log(`${Object.keys(overrides).length} en-US overrides written to ${EN_US_FILE}`);
}
