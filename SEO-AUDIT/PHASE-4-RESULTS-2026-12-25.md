# Results: before and after

25 December 2026. Local production build on this PC, compared with the published version. **Nothing is committed, pushed or published.** Plan: [PHASE-1-AUDIT-2026-12-25.md](PHASE-1-AUDIT-2026-12-25.md).

## Scores

Same method as the Phase 1 audit. Plain averages, out of 100.

| # | Category | Before | After | Status |
|---:|---|---:|---:|---|
| 1 | Technical SEO | 97 | 97 | Same |
| 2 | On-page SEO | 98 | 98 | Same; five small faults fixed |
| 3 | Content SEO | 90 | 93 | Better |
| 4 | E-E-A-T (judged) | 66 | 68 | Slightly better; needs a real expert |
| 5 | Structured data (judged) | 95 | 95 | Same |
| 6 | International SEO | 97 | 97 | Same |
| 7 | Image and video SEO | 94 | 94 | Same |
| 8 | Off-page SEO (judged) | 7 | 7 | Needs profiles and mentions |
| 9 | AEO | 98 | 98 | Same |
| 10 | GEO | 65 | 65 | Needs profiles, mentions and an expert |
| 11 | AI agent readiness | 100 | 100 | Same |
| 12 | Desktop performance | 100 | 100 | Same |
| 13 | Mobile performance | 99 (corrected) | 99 | Same average; homepage steadier |
| 14 | Accessibility | 100 | 100 | One small button fixed |
| 15 | Security checks | 95 | 95 | 0 known vulnerabilities |
| 16 | **Overall** | **87** (corrected) | **87** | |

**Correction:** the Phase 1 audit gave mobile performance as 89 and the overall score as 86. The PC was busy during that test. With both versions run side by side on a free PC, the published version also averages 99, which makes its overall score 87.

## Phone speed, old and new run side by side

| Page | Old runs | New runs |
|---|---|---|
| Homepage, US | 100, 100, 100, **88** | 99, 98, 100, 99 |
| Homepage, German | 100 | 100 |
| Loan calculator, US | 100, 100, 99, 100 | 99, 98, 100, 100 |
| Loan calculator, Japanese | 95 | 97 |
| US salary | 99, 99 | 99, 99 |
| Metres to feet | 100 | 100 |
| Loan guide | 100 | 100 |
| Calculators list | 100 | 99 |

- The old homepage sometimes gets a largest-text time of 3.8 s: in 1 of 4 runs here, and in all 4 homepage runs while the PC was busy (79 to 87). The new homepages never did, in 9 runs of this build, including one at 95 while the PC was slow.
- The first text appears about 0.1 s earlier. JavaScript blocking time is about the same.

## What changed

| ID | Issue | Result |
|---|---|---|
| H1 | Homepage on phones | Fixed: the cookie notice comes earlier in the HTML |
| H2 | JavaScript blocking | **Not changed.** Splitting the start-up raised scores, but it moved content out of the main HTML and made calculators jump. It was removed |
| H3 | Similar country tools | Partly: a comparison table on 80 of 81 tools per language, filled in by the existing calculators. The share of own words did not improve (19% to 18%, US English), because the table adds figures and shared wording |
| M1 | Script delaying the first paint | Fixed |
| M2 | Thin category pages | Better: text on 17 pages in 12 languages. Hub pages with 150 words or more: 70% to 89% |
| M3 | Shared "last changed" dates | Pages can now have their own date. Used for country tools and the 17 category pages |
| M4 | About page and adverts | Text now says no adverts are shown at present |
| M6 | Cookie notice on phones | 385 px high before, 273 px now (US English) |
| L1 | Worked examples | No change needed: the 19 pages have one in the quick answer or a table |
| L2 | Video preview size | Not changed: smaller files would look less sharp |
| L3 | Small footer button | Fixed |
| L5 | Guide author | Schema now names the publisher, Sandip Patel |
| L6 | Four short descriptions, one long title | Fixed |
| Extra | Missing spaces before "2026" in tax notes | Fixed in English |

Not started: H4 (expert), H5 (profiles), H6 (Search Console), M5 and L4 (Hostinger).

## Checks

| Check | Result |
|---|---|
| Pages | 3,654 of 3,654 load; canonicals, language links, titles, descriptions and headings 100% |
| Internal links | About 282,000, all to known pages |
| Comparison table | 1,070 values, all equal to the calculator's own result |
| Security, types, lint, translations, consent, tax cases | All passed |
| Design | 7 pages at 1440, 768 and 390 px: same height as before, except the salary page with the new table. No sideways scrolling, no console errors |
| Interactions | Card hover, button hover and ripple, cookie choice, privacy dialog, menu, search, FAQ, loan result, error message and 404 page work |

## Limits

- New text in ten languages was written by AI and has not been read by a native speaker. The tax tables were not checked by an expert, only against the existing calculators.
- Speed was measured on this PC, not on Hostinger.
- The WebMCP tool script was not tested in a browser that supports WebMCP.
- Browsers other than Chrome were not tested.
