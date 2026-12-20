# Low-scoring criteria: improvements and QA

Status: QA-pass local changes on Dev. No commit, push, Main merge or live deployment. The full audit target of 95 is not met.

## What changed

1. Tool reference links were visible on the page but absent from WebApplication citations. The tool route now passes its actual visible source URLs into the shared schema builder. Fifteen sourced tools across twelve locales (180 pages) now expose those references in structured data. Five existing document identities were reused as source labels; no invented authority or reviewer was added.
2. Working Days and Date Difference lacked direct, contextual FAQs despite having endpoint/holiday/UTC limitations in prose. Each now has three visible questions in eleven base languages/twelve published locales. Answers cover inclusive endpoints versus elapsed days, manual holiday counts, reversed dates and UTC/DST behavior. They reflect existing arithmetic, not new calendar rules. FAQ configuration and text stay on the server; existing native details/summary controls are reused.
3. Existing agent capabilities were actually exercised rather than credited merely for a script tag. Registration/search, invalid-input rejection, cancellation and cleanup passed in twelve locales with a simulated modelContext; the early page-link tool was executed against a document fixture. The local MCP endpoint initialized and returned all thirteen public resources. No native-browser WebMCP certification or external scanner score is claimed.
4. The earlier GSC investigation evidence was reconciled into T9. This is evidence credit, not credit for a traffic recovery or a new release. The report still cannot explain every excluded self-canonical URL.

No new runtime route or dependency was added. Client dictionaries contain none of the new FAQ keys. No tax/medical rates, formulas or publisher facts were changed.

## QA evidence

- Full check PASS: lint zero errors and three pre-existing historical audit-script warnings; TypeScript and i18n pass. All eleven published base languages cover 2,672 source keys. Existing tax checks pass 26 fixtures and 7,207 Polish rounding cases.
- Release build PASS: 3,936 generated routes; build ID 3PSnIq6zRyoCV4KAiDfQM.
- All 276 localized tool pages checked. All 180 sourced tool pages match visible reference URLs with structured citations; all 72 FAQ Q&A pairs across 24 pages match visible native disclosures and FAQPage answers. No FAQ keys leak into client dictionaries.
- Whole generated corpus PASS: 3,744 localized HTML pages, twelve sitemaps, 3,654 unique sitemap URLs, 47,442 alternate pairs and 282,498 internal links; zero issues/unreachable sitemap URLs; maximum click depth four.
- Nine date-arithmetic claims checked against implemented functions: same-day weekday/weekend behavior, reversed dates, illustrative holiday subtraction and UTC spans across DST dates. This is functional verification, not professional certification or native-language review.
- Agent QA PASS: 84 catalogue registration/search/validation/abort/cleanup checks in twelve locales; bootstrap link filtering/deduplication; local MCP initialization, thirteen resource reads, unknown-resource rejection, untrusted-Origin 403 and GET 405.
- Browser: English Working Days and Russian Date Difference inspected at 1440/768/390px. All six questions opened; keyboard Enter closed/reopened answers and Tab navigation continued through controls. Answers wrapped without visible horizontal overflow.
- Original browser profile showed data-font CSP blocks and an asynchronous message-channel error. These were not reproduced on fresh loads in a separate Incognito window; Working Days input changed from zero to one holiday and the result changed from 21 to 20. The isolated window also loaded Russian Date Difference with only the usual HMR connection log and no observed console errors. The temporary private window was closed, the original window retained, and CSP was not weakened. This isolates a profile-dependent symptom; it does not identify a particular extension as the cause.
- Homepage static script budget: fifteen scripts, gzip estimate 226,725 bytes, unchanged from the preceding local candidate. This does not cover all dynamically loaded chunks and is not a fresh Lighthouse or field-speed score. No live speed claim is made for undeployed edits.
- git diff --check PASS for application source.

Raw temporary QA evidence remains in ignored tmp/seo-criteria-pass/.

## Score changes on the unchanged rubric

| Checkpoint | Before | After | Reason |
| --- | ---: | ---: | --- |
| GSC evidence reassessment | 77.45 | 79.45 | T9 +2.00: partial first-party indexing/crawl evidence now available |
| This code/content and functional QA pass | 79.45 | 80.20 | A3 +0.25, A5 +0.25, G2 +0.25 |

Original baseline was 74.45. Total assessed increase is 5.75. Scores are internal audit judgments, not Google scores, AI citation rates or ranking predictions. The detailed JSON criterion sums and category sums are reconciled; a previously stale copied criterion list in CURRENT-CODE-SCORE.json was synchronized without awarding extra points for the synchronization.

## What is still unavailable or skipped

- GSC Core Web Vitals report last updated 2026-12-18 explicitly reports insufficient usage data for both mobile and desktop over the preceding 90 days. Real-user INP/CWV quality cannot be fabricated from lab scores.
- Eight total points belong to four still-unverified criteria: full independent statutory/medical model validation, actual citations in five AI engines, site-specific AI referral measurement and real-user CWV. With those skipped, the optimistic mathematical ceiling is 92/100 even if all other criteria were perfect. It is not possible to honestly claim 95 from this local code pass.
- Business telephone/address, verified external profiles, reviewer identity/qualifications and native-language review remain skipped as requested. No extra information is needed from the owner to review these local changes.
- The available Analytics tab belonged to a different site; no target-site referral dataset or settings were inferred from it and no analytics settings were changed.
- Independent expertise, broader intent/quality review, hosting-layer redirect behavior, complete accessibility/native WebMCP interoperability and actual post-release indexing remain only partially assessed. These lost points are not a list of confirmed software defects.

## References

- [MDN Date reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date): UTC/local-time API distinction; endpoint and holiday policies remain the site's documented behavior.
- [Schema.org citation](https://schema.org/citation): reference-property semantics, not a guarantee of search enhancements.
- [Score history](SCORE-HISTORY.md), [criterion ledger](POST-FIX-SCORE.json), [deferred inputs](DEFERRED-INPUTS.md).
