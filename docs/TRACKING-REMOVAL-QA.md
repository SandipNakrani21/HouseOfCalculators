# Tracking removal — final local QA

> Superseded on 25 December 2026: at the owner's request, Google Analytics 4 is back with a new property and the consent banner. `check-tracking-removal.cjs` was replaced by `check-analytics-consent.cjs`.

Status: PASS within the scope below. Local Dev worktree only. No push or live deployment. No external account access, DNS token, invitation or property was changed.

## Removed

- GA4's hard-coded measurement ID, optional environment-variable activation, loader and page-view/attribution events.
- GA-connected web-vitals reporting, consent bootstrap/banner/settings and state helpers; unused consent preference functions and translated analytics-only text.
- Google Analytics collection/loader permissions from the CSP.
- Analytics sections in privacy/cookie definitions and the obsolete consent QA script, replaced by a tracking-removal guard.

No GSC/Bing verification tags, verification files or IndexNow integration were found in the application source/public files. GSC ownership was observed to use the domain-name provider (DNS); local source edits do not revoke it. Ahrefs verification and WebMCP were retained because they are outside the three services requested.

## Verification

- npm run check: PASS (zero errors; three existing audit-document lint warnings). Includes online dependency security scan, tracking-removal guard, tax regression checks, types and published-language coverage.
- npm run build:release: PASS, 3,936 static outputs. Build ID is recorded in the local generated output.
- 3,746 generated HTML files: old GA measurement ID, tag loader/collection hosts and Google/Bing verification tags absent.
- All 24 privacy/cookie pages across twelve locales: headings/navigation preserved, no analytics consent notice.
- Full localized corpus: 3,744 pages, 3,654 sitemap URLs, 47,442 alternate pairs and 279,042 internal links; zero detected issues/unreachable sitemap URLs, maximum click depth four.
- Browser QA previously completed in this removal pass: 390px privacy page, 768px cookie page and 1440px homepage; no horizontal overflow, GA scripts or analytics consent UI. Temporary viewport override reset.
- Final security gate: PASS, zero npm-reported vulnerabilities; ws baseline verified. This does not rule out unknown vulnerabilities or certify the live hosting scanner.
- git diff --check for modified source/config: PASS.

## Additional security fix

The required audit newly reported high-severity jsdom/parse5 findings (GHSA-wp8c-jm64-5g84). Upgraded development-only jsdom to 31.3.0 and parse5 to 8.1.1 through its dependency tree. Full checks and build pass with the updated tree. The current development runtime is Node 24; this jsdom release requires Node ^22.22.2, ^24.15.0 or >=26.

## Remaining external actions

The owner changed the account request to instructions only. No transfer/removal was executed. See SEO-ACCOUNT-DISCONNECTION-STEPS.md for data-preserving steps from the old login to the requested new login. The live website still uses the previously deployed code until a later authorized release. A hosting NEXT_PUBLIC_GA_ID variable, if present, should also be retired at release; this candidate no longer reads it. No SEO score or live traffic recovery claim is made.
