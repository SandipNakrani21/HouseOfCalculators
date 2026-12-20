# GSC crawled-but-not-indexed investigation

Status: investigation and local code correction; no push or live deployment. Final build and scoped QA passed; remaining indexing uncertainty is stated explicitly below.

## Evidence and limits

The authenticated Page indexing report last updated 2026-12-14 reports 1,006 affected URLs. Its CSV export exposes 1,000 examples; the remaining six cannot be identified from this export. Exported URL/date data is kept only under ignored tmp/gsc-exclusions/, not added as a public source file.

Export crawl dates are old: 718 examples were last crawled in October, 264 in November, and only 18 in December (latest 2026-12-12). Thus 982/1,000 examples have no December crawl recorded in this export; it cannot demonstrate that later December fixes have been reprocessed by Google.

Every exported example was fetched from the live website on 2026-12-20, with at most three concurrent requests and redirects disabled for the first response:

| Result | URLs | Interpretation |
| --- | ---: | --- |
| 200, self-canonical | 866 | Fetchable now; exclusion cause not explained by a response or canonical blocker found in this pass. |
| 200, canonical to another country-tool slug | 13 | Salary aliases for the four countries already consolidated to income-tax. Redirect alignment fixed locally. |
| 308 | 121 | Old country VAT (61), pension (42), property-tax (18) routes already consolidate to shared calculators. Their old URLs should not be restored as separate index targets. |
| 4xx / 5xx / network failure | 0 | No current response failure among exported examples. This does not establish historical uptime. |

All 879 live 200 pages have one H1, main HTML content, no detected meta noindex and no X-Robots-Tag response header. Largest sampled HTML body: 272,870 bytes. These structural checks do not establish editorial quality, translation accuracy, uniqueness against external sites or guaranteed index eligibility.

All 121 redirects resolve to 29 distinct destination URLs. Each destination returns 200 and declares itself canonical, without another redirect.

## First-party URL Inspection

- English Working Days: excluded, last indexed-system crawl 2026-12-11 00:46:45; fetch successful, crawling/indexing allowed; declared and Google canonical are the inspected URL. Live test on 2026-12-20 02:27 reports URL available to Google and can be indexed; smartphone screenshot shows the normal page header and title without the former blocking welcome modal.
- German Brazil salary: excluded, last crawl 2026-12-12 00:24:19; fetch successful and indexing allowed. Declared canonical is income-tax while Google-selected canonical remains the inspected salary URL. Public fetch confirms a 200 alias, making the canonical/response inconsistency concrete.
- Italian Italy income tax: excluded, last crawl 2026-12-11 00:53:22; fetch successful, crawling/indexing allowed; declared and Google canonical are the inspected URL. Live test on 2026-12-20 02:31 reports URL available to Google and can be indexed; smartphone screenshot shows the localized normal page.

Times are copied from the GSC interface; no timezone conversion inferred. Live tests do not predict actual indexing or canonical selection.

## Code correction

src/proxy.ts now sends the existing wage-only salary aliases for BR/TR/CN/MX to the income-tax URL with a permanent 308 before rendering. The existing canonical identity helper supplies the mapping; all twelve published locales are covered. Query parameters are preserved and HTTP redirects retain incoming fragments in the browser.

The alias models use salary v16 and income-tax v18. Their equivalent calculation logic was checked for the four countries. readShareQuery supports an explicitly supplied, validated legacy input rename, and CalculatorRunner enables it only for income-tax v18 in these four countries. Old salary inputs are renamed to income while normal validation stays active. Other versions retain the existing obsolete-model warning; different country models, including Japan, are not consolidated. No tax rates, formulas, reviewer facts or native-language certification changed.

This improves consolidation for 13 affected examples and 48 total locale/country alias routes. It does not prove that duplicates caused every exclusion, and redirecting an alias is not intended to index that alias separately.

## What remains unexplained

The remaining 866 current self-canonical examples have no technical exclusion found by this pass. Google documents this label as a crawled URL it has not indexed; the label alone is not a diagnosis of thin content, penalties, hosting instability or an algorithm update. Repeated resubmission or changing canonicals indiscriminately is not a demonstrated fix.

Prioritize the self-canonical tools needed by real visitors (Working Days, Loan and core country income-tax pages), assess their distinct explanations/examples against their intended queries, and monitor the inspected URL after an authorized release and later Google recrawl. Keep country/locale variants that have a distinct function. Do not remove hundreds of language pages or fabricate business/reviewer details to force the report count down. Independent reviewer and owner-profile information remains skipped as instructed.

## References

- [Google: Page indexing report](https://support.google.com/webmasters/answer/7440203?hl=en)
- [Google: URL Inspection limitations](https://support.google.com/webmasters/answer/9012289?hl=en)

## QA

- Full npm run check PASS: zero lint errors; three existing historical audit-script warnings. Existing tax checks pass 26 reference/regression fixtures and 7,207 Polish rounding cases.
- Targeted model/share checks PASS: twenty migration/equivalence/validation cases across four country models; unrelated country identities preserved.
- Local HTTP QA PASS: all 48 redirects preserve query values and target the canonical path; four target/control pages return 200; invalid country URL returns 404.
- Full release build PASS: all 3,936 generated routes; build ID ZFQzuqiF3WTlOBd9X6aU0.
- Generated corpus PASS: 3,744 localized HTML pages, 3,654 sitemap URLs, 47,442 hreflang pairs and 282,498 internal links; zero issues or unreachable sitemap URLs; maximum click depth four.
- Homepage static scripts: fifteen scripts, gzip estimate 226,725 bytes, unchanged from the immediately preceding local candidate. This does not measure the dynamically loaded calculator chunk or constitute a live speed score.
- Browser PASS for the changed flow: an incoming BR salary fragment with salary=120000 and modelVersion=16 redirected to income-tax while preserving the fragment; hydrated income became 120000. Editing it to 130000 updated the displayed result to R$98,148.58. Layout inspected at 390/768/1440px; no visible horizontal overflow. No console messages occurred during the tested amount update after clearing prior messages.
- Console limitation: the development browser logged CSP blocks for data:font/ttf fonts during initial loading. The font source was not established; no data:font references were found in app src/public. This pass did not weaken font-src to suppress those messages. No calculation exception or server error occurred in the changed flow. Do not describe the entire page-load console as error-free.
- git diff --check PASS for application source. Branch remains Dev, with no commit, push, Main merge or deployment performed.
