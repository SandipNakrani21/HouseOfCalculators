# The Calculators House

*Every Calculation. One Global Home.*

A global, multilingual, mobile-first site of calculators, converters, tools,
reference tables, guides and country-specific utilities. Every page is
statically generated; every calculation runs in the browser, with no round
trip between moving a slider and seeing the answer. Revenue comes from
organic search and Google AdSense.

```bash
npm run dev        # http://localhost:3000 (the only environment)
npm run check      # lint + types + i18n coverage
npm run build      # pre-render routes for hosting with npm start (one runtime copy)
npm run build:release # create a portable standalone runtime for packaging
npm run package:deploy # copy only runtime files into dist/deploy-<build-id>
```

Project status, decisions and the pending list live in
[`PROJECT_STATE.md`](PROJECT_STATE.md). The UI rules live in
[`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md); the working rules in
[`CLAUDE.md`](CLAUDE.md).

## Hosting storage

Use `npm run build` and `npm start` for Git-based hosting. The default build
keeps one Next.js runtime instead of also generating a duplicate standalone tree.
Successful builds trim disposable compiler caches and inactive development output;
runtime image caches are preserved. Byte-identical, non-revalidating RSC and
image output is hard-linked after a hosting build; all paths and contents remain
available. Builds with ISR are left untouched. Hard-link support is optional: if
the filesystem refuses it, independent files are retained. Run `npm run storage:audit` to measure bytes
and file/directory counts without deleting anything, including unique file bytes
and inodes within each measured tree. A hosting provider may count paths rather
than unique inodes; a copy/upload can also expand hard links, so only a fresh
provider measurement proves the final saving. Verify a hosting build with
`node scripts/verify-deploy.cjs --host` before deploying.

For a portable release, use `npm run build:release`, then
`npm run package:deploy`. CI uses this explicit release build. Upload the packaged
runtime alone, without the source checkout, full build directory or old releases.
Packaging also deduplicates immutable runtime data after copying it, so a
link-preserving tar archive can retain those savings. Release manifests report
both path counts and unique file bytes/inodes. Standalone native dependencies
must be built for the server's OS and architecture.
Existing release archives are retained; deleting server backups is a separate action.

## Fewer files on the server

- Links use `components/ui/Link`, which does not preload pages. `npm run build` then removes the preload files Next.js would write for every page (about 14,700 files and 20,700 folders). Import `Link` from there, not from `next/link`: a preloading link would ask the server for files that no longer exist.
- Only the runtime packages are needed after the build. If the host lets you set the build command, use `npm run build && npm prune --omit=dev`. That removes about 12,800 more files. Do not run it on a development computer.

## Telling Bing about changed pages (IndexNow)

IndexNow notifies Bing and other participating engines about changed URLs.
Google does not use it. `npm run indexnow -- 2026-12-24` reads the live
sitemaps and lists the pages whose `lastmod` is on or after that date. It is a
dry run: nothing is submitted unless `--send` is added, which should only be
done after a deploy. Optional: `--locale=en-us` for one language, and
`--origin=http://localhost:3000` to preview against a local copy (dry run only).
The key file, `public/<key>.txt`, is public by design and must stay in place.

## What is in it

| Section | Contents |
|---|---|
| Calculators | 60, across finance, business, health, education, maths and construction (19 of them country-specific tax and payroll tools) |
| Converters | 13 unit categories and 61 "metres to feet" style pair pages |
| Tools | 23 date, number, planning and random tools |
| Charts | 19 reference tables, each generated from code |
| Guides | 12 formula guides: formula, variables, steps, worked example, calculator, FAQ |
| Countries | 22 countries, each with its own tax, currency and formatting |

## Stack

- **Next.js 16** (App Router, Turbopack, `proxy.ts` rather than middleware),
  **React 19.2**, **TypeScript** strict.
- **Tailwind CSS v4**. Design tokens in `src/styles/tokens.css`, components in
  `src/components/ui`. One light theme on a white page.
- **Custom i18n**: flat JSON dictionaries, English fallback, readiness gate.
- **lucide-react** icons plus the brand icon pack in `public/landing`; charts
  are hand-written SVG.
- No backend and no database: content is configuration.

## URLs

```
/{locale}                                   /en-us
/{locale}/{section}/{category}/{slug}       /en-us/calculators/finance/mortgage
/{locale}/countries/{country}/{slug}        /en-us/countries/gb/stamp-duty
```

**Locale ≠ country.** The locale (language + market) is in the URL. The country
is a separate setting, kept in a cookie, that drives currency, number
formatting and statutory rules: you can read in English while calculating for
Germany. A calculator whose rules differ by country lives under
`/countries/{country}/`; one where the country only sets the currency has a
single URL under `/calculators/`.

## Languages switch themselves on

A missing key falls back to English, which is right at runtime but the wrong
promise in a language picker. `isLanguageReady` measures each dictionary
against English and applies the launch-language gate. Twelve locales currently
ship: English (US and UK), German, French, Spanish, Portuguese, Russian,
Turkish, Japanese, Chinese, Italian and Dutch. `npm run i18n` shows current
coverage; key coverage does not certify translation accuracy.

`src/lib/i18n/index.ts` holds every dictionary and is **server-only**. Client
components import `src/lib/i18n/core.ts` and receive the active dictionary
from `LocaleProvider`. `npm run metadata` generates separately loaded locale
modules, so the active language is cached as JavaScript rather than repeated
in every page's HTML and RSC segments. Run it after dictionary/model changes;
`npm run check` rejects stale generated files.

Counted phrases use `plural()` from `core.ts` with CLDR keys (`key.one`,
`key.other`, and `few`/`many`/... where a language has them).

### One language, several markets

A locale is a language *and* a market, and each is optimised for its own
readers and search engines. `dictionaries/regional/<locale>.json` rewords
only the keys that differ for that market, on top of the language:

- `en.json` is written in **British English**; `regional/en-GB.json` adds
  the few words the base spells the American way ("Maths").
- `regional/en-US.json` is **generated** (`npm run i18n:en-us`, rules in
  `scripts/en-us-spelling.mjs`): meters, liters, amortization, installment,
  wrench, metric ton. `npm run i18n` fails if English copy changed and the
  file was not regenerated, so rerun it after editing `en.json`.

Titles, descriptions, headings, FAQs, structured data (`inLanguage`, offer
currency, one `WebSite` per locale linked as translations), Open Graph
locales, hreflang (per locale, plus a language-only `en` and `x-default`),
dates and `/{locale}/llms.txt` all follow the page's locale. Site search
folds British and American spellings together, so "metres" finds "Meters".
A future language with several markets (pt-BR / pt-PT, es-ES / es-MX) gets
its own regional files the same way; call `createTranslator(language, locale)`
from pages so the market's wording applies.

## Adding a calculator

1. Pure logic in `src/lib/<area>/`.
2. A definition in `src/config/calculators/definitions/`: fields, `compute`,
   and an honest `countryRelevance`.
3. Register it in `src/config/calculators/index.ts`.
4. English copy in `src/lib/i18n/dictionaries/en.json`; reuse the shared
   `field.*` and `result.*` keys.

Search, grids, the sitemap, the page, its structured data and share links all
follow from the definition. A guide that lists the calculator in its `related`
links shows up on the calculator page automatically.

## Before launch

- Statutory source-review coverage is recorded in
  `src/config/calculators/provenance.ts`. Unreviewed country models are
  temporarily withdrawn from public tool routes and discovery; internal
  engines remain available for review. The tax checklist
  in [`docs/tax-rules-to-verify.md`](docs/tax-rules-to-verify.md) remains useful
  for further independent review.
- Operator details are populated in `OPERATOR` in
  `src/config/legal/definitions.ts`; verify them before changing ownership.
- Verify deployment values for `NEXT_PUBLIC_SITE_URL` and
  `NEXT_PUBLIC_ADSENSE_CLIENT`, consent delivery and account settings.
- See [current policy audit and remaining checks](docs/policy-audit-2026-10-18/SETUP-STATUS.md).
- Hostinger deploys GitHub `main`. Verify the deployed release at
  `/.well-known/release.json`; a successful push alone is not deployment proof.
- See [media provenance](docs/MEDIA-PROVENANCE.md) and
  [six-point implementation status](docs/policy-audit-2026-10-18/SIX-POINTS-STATUS.md).
