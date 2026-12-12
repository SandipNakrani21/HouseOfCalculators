# Mobile performance fixes — 12 December 2026

Status: implemented locally on Dev; not pushed or deployed. The requested score above 97 is not yet verified.

## Measured production baseline

[Google PageSpeed mobile report](https://pagespeed.web.dev/analysis/https-thecalculatorshouse-com/zj1bu3vc40pa44gf6xsdrd?form_factor=mobile), captured 12 December 2026 at 03:17 IST: performance 95, FCP 1.1 s, LCP 2.9 s, TBT 0 ms, CLS 0.008, Speed Index 2.8 s. This is a fresh measurement, separate from the supplied Hostinger score of 91.

The report identified the cookie notice paragraph as LCP, with 2,500 ms element render delay. Its component previously omitted the notice until client hydration. This is a measured performance problem, not proof about the historical search traffic drop.

## Changes

- Server-render the first-visit consent notice so it can paint with the document.
- A small head script hides the notice before paint only when a valid, unexpired saved choice exists. Invalid, expired or blocked cookies leave it visible. Analytics remains denied by default and still requires acceptance.
- Synchronize saved-choice visibility when preferences expire or change.
- Render the complete hero heading, lead, badge and search immediately instead of using delayed reveal/typewriter effects. Remove unused typewriter CSS. The English heading now has one child element instead of 36; visible wording is unchanged.

## QA

- Production build passed: 3,936 generated pages, build r8CcHUqT2G5fIko8mo7YE.
- npm run check passed; three existing lint warnings remain. An earlier overlapping check/build run produced missing generated type errors; the sequential rerun passed.
- Production runtime verification passed: 72 routes across 12 locales, 17 scripts, one stylesheet, four RSC requests and six images, including Loan and Working Days.
- Eleven consent bootstrap checks passed: new visitor, accept/reject records, expiry, future timestamp, wrong version/scope/choice, malformed cookie and blocked cookie access.
- All 12 homepage documents passed initial-HTML checks for notice, bootstrap, complete heading, canonical and structured data.
- Native Chrome opened the optimized production homepage at mobile width with heading, search, language/country controls and both consent buttons present.
- Source diff whitespace checks passed.

## Remaining measurement

The shared PageSpeed API returned quota exceeded. The native Chrome Lighthouse baseline returned a Performance error, and subsequent audit controls could not be operated reliably due to window/control bounds errors. No valid optimized performance score was obtained. Do not represent the local code changes as a verified 98/100 or a live improvement. A valid mobile audit of this production build and then a post-deployment Google/Hostinger measurement are still required.

No Main push or live deployment was performed. Existing unrelated documentation, storage and dependency changes were preserved.
