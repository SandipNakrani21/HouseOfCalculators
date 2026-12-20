# Follow-up SEO improvements and QA

Status: implemented and QA-pass locally on Dev; not pushed or deployed. Full audit target 95 remains unmet.

## Score comparison

Same weighted rubric throughout: original 74.45/100; previous local pass 77.2; final local candidate 77.45 (77.5 rounded). Attribution gains 0.25 points for direct source links and named answer citations. Additional description edits do not automatically earn more points. Twelve external-evidence points remain unawarded; their absence is not evidence of twelve code defects. This is an internal audit assessment, not a Google score or ranking guarantee.

## Changes

- Two model-specific country FAQ answers now link to the existing source panel. Answer and application structured data use named references from the same model-source registry.
- Another twelve descriptions clarify implemented limits, bringing the cumulative total to 35. Includes ISO week years, UTC date handling, number-word language, and cooking volume versus weight.
- Earlier country FAQ localization and canonical salary-alias linking remain included. No new dependencies or client components.

## Validation

- Full check and release build: PASS. Zero lint errors; three existing audit-script warnings.
- Tax fixtures: 26 cases plus 7,207 Polish rounding cases PASS.
- All generated output: 3,744 HTML pages, twelve sitemaps, 3,654 unique sitemap URLs, 47,442 alternate pairs and 282,498 internal links; zero issues and zero unreachable sitemap URLs. Maximum click depth four.
- Source evidence: 84 pages across twelve locales, 912 named citations match visible model sources; FAQ answer text matches structured data and source anchors resolve uniquely.
- Existing prerender regression: 53 pages and 100 chunks PASS.
- Packaged runtime: 72 routes, 17 scripts, one stylesheet, four RSC requests and six images PASS. Build eE_eXR4dFxHyqvlMrneey.
- Browser: FAQ keyboard operation and source-panel jump verified; layouts reviewed at 390, 768 and 1440 pixels. Fresh tested interaction produced no console messages after clearing historical logs.
- Homepage static script gzip estimate: 226,725 bytes versus historical baseline 225,553 (+1,172 bytes, about 0.52%); fifteen static scripts in both. This budget check is not a fresh Lighthouse or field-speed result.

## Google indexing evidence

Authenticated Page indexing report last updated 2026-12-14: about 1.02K indexed and 1.37K excluded. Reasons: 1,006 crawled currently not indexed; 234 discovered currently not indexed; 76 redirects; eight proper alternate canonicals; 43 different Google-selected canonicals; two forbidden 403; zero server 5xx and zero 404. Redirect and canonical exclusions are not automatically defects. These historical counts neither prove the traffic-drop cause nor validate the new local candidate.

Next investigation should prioritize the two 403 examples and representative URLs among the 43 different canonicals, then content/indexing patterns among the crawled exclusions. Do not change canonical or remove language routes solely to reduce report counts. No indexing requests or remote configuration changes were made in this follow-up.

## Remaining limits

See DEFERRED-INPUTS.md. Business details and verified reviewer identities stay omitted as instructed. Native-language professional review, independent statutory/medical validation, actual AI citations/referrals and real-user CWV cannot be invented. No 95+ or live-speed claim is made. Existing historical live scores are separate evidence.

Evidence logs: tmp/seo-followup/. Original baseline and per-criterion ledger remain in POST-FIX-SCORE.json.
