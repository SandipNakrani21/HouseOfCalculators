# WebSocket patch and statistics optimization — Dev QA, 12 December 2026

The dependency lockfile updates jsdom's transitive ws dependency from 8.23.1 to 8.23.2, the patch specified by the two reported Hostinger advisories GHSA-w7p6-25gg-jppr and GHSA-rx28-c24h-x234. No new browser dependency is added.

Statistics render their final computed values immediately. Removed the unused CountUp client component and the statistics strip's entrance transform. This removes hydration, animation frames and intermediate numbers for this content while preserving figures, labels and layout.

Validation completed against these changes:

- Full npm run check: PASS, with three existing lint warnings.
- Production build: PASS, 3,936 pages, build CT-htjnGzQLG0yqpHfr2U.
- Production runtime QA: PASS, 72 routes across 12 locales, 17 scripts, one stylesheet, four RSC responses and six images.
- Twelve homepage documents: final 60/36/22/100% statistics present initially; no statistics reveal transform; unused counter module removed.
- Installed and lockfile ws versions both 8.23.2; jsdom compressed WebSocket echo and graceful shutdown passed.
- npm audit reported zero known findings; source whitespace checks passed.

Scope: Dev only. No Main update or live deployment is part of this push. The live Hostinger vulnerability scan will not reflect this patch until an authorized deployment is scanned. No new mobile/desktop score of 99+ is claimed for these undeployed changes. Organization contact/profile fields remain intentionally deferred; the Hostinger renderer failure is a separate unresolved finding.
