# Security dependency review — 16 December 2026

Scope: the ten Hostinger findings reported against Next.js 16.4.6 and semver 6.3.1/7.8.5. Changes are for Dev only; no Main push or live deployment is authorized in this task.

## Evidence and remediation

The official Next.js 16.5.2 release explicitly lists security fixes for all eight reported Next.js advisories. Individual advisory API lookups returned 404 during this review; that is not evidence that the scanner findings were false positives. Release evidence: https://github.com/vercel/next.js/releases/tag/v16.5.2

| Finding | Severity | Remediation |
| --- | --- | --- |
| GHSA-7v27-pfr2-q832 — self-hosted image optimization DoS | High | Next.js 16.5.2 |
| GHSA-8887-pcm3-cj28 — crafted TIFF image DoS | High | Next.js 16.5.2 |
| GHSA-88fg-wmqf-r2vf — automatic HEAD streaming handler DoS | High | Next.js 16.5.2 |
| GHSA-rq6j-fh97-5944 — unsafe distDir artifact/key exposure | High | Next.js 16.5.2 |
| GHSA-4f2j-f7g9-g3gf — Server Action redirect credential disclosure | High | Next.js 16.5.2 |
| GHSA-ccxq-p9j9-rxm5 — Turbopack font certificate trust | Moderate | Next.js 16.5.2 |
| GHSA-v3w4-h9c5-whmh — proxy authorization bypass | Moderate | Next.js 16.5.2 |
| GHSA-v7pf-f7p7-pj9g — cross-origin prefetch XSS | Moderate | Next.js 16.5.2 |
| CVE-2026-137201 / GHSA-rfgr-cjwv-66j6 — semver 6 | Moderate | 6.3.1 → 6.3.2 |
| CVE-2026-137201 / GHSA-rfgr-cjwv-66j6 — semver 7 | Moderate | 7.8.5 → 7.8.6 |

The two semver entries are separate installed major versions of one underlying vulnerability. Official affected ranges and patched releases: https://github.com/advisories/GHSA-rfgr-cjwv-66j6

Next.js and eslint-config-next are pinned together to 16.5.2. The framework's image dependencies update with it. semver updates stay within each dependency's existing major-version range; no forced incompatible override is introduced.

## Application exposure

Dependency findings confirm affected versions, not successful exploitation. This application uses the image optimizer. Its distDir remains the default `.next` outside public assets; no unsafe custom distDir was found. The proxy handles public locale/host redirects rather than protecting authenticated areas. The release build uses webpack. Those scope limits do not replace the upstream patches. No disruptive exploit requests were sent to the live site.

## QA

- `npm audit --json`: zero reported vulnerabilities across production and development dependencies. The registry audit initially reported only semver; the eight Next.js fixes were independently verified against the official release notes.
- Lockfile and installed dependency tree: Next.js, eslint-config-next and @next/eslint-plugin-next 16.5.2; every semver package is 6.3.2 or 7.8.6. Packaged runtime independently confirms Next.js 16.5.2.
- `npm run check`: PASS (lint, types, i18n, generated assets, consent checks, 26 tax fixtures and 7,207 Polish rounding cases). Three existing warnings in historical audit scripts; zero lint errors.
- `npm run build:release`: PASS; all 3,936 routes generated.
- `npm run package:deploy`: PASS, strict runtime-source inspection and hard-link deduplication included.
- `node scripts/verify-deploy.cjs`: PASS; 72 routes across 12 locales, 17 scripts, one stylesheet, four RSC/prefetch responses, six optimized logo requests including legacy widths, sitemap/robots and missing-route 404.
- Existing prerender QA: PASS on 53 pages / 12 locales; valid schema/metadata, localized text and no server-only source prose leaking into 100 client chunks.
- Homepage bundle guard: PASS; still 15 initial script references, gzip estimate 225,553 → 226,723 bytes (+1,170 bytes, below the existing 5 KiB regression threshold). This is a transfer-size guard, not a Lighthouse speed score.
- Browser QA on local Next.js 16.5.2 dev server: Loan and Working Days at 390, 768 and 1,440px; no visible horizontal overflow in inspected viewports. Loan 100,000 at 9.5% / five years updates payment to $2,100.19 and chart to $26,011.17 interest. Working Days 16 December 2026–15 January 2027 updates from 23 to 21 when two holidays are entered. Keyboard Tab, header language/country visibility, page loading and unfiltered console checked; no runtime errors observed. This is targeted regression coverage, not an exhaustive browser crawl.
- Local Windows runtime package: 908,801,848 logical bytes / 44,179 paths; hard-link-aware unique file bytes 868,039,995. These are local artifact measurements, not Hostinger account disk/inode percentages. No hosted files were deleted.

The framework generated an additional upgrade-reminder block in AGENTS.md during local dev startup; that generated block is retained so the checkout does not repeatedly become dirty on startup. No application UI, calculator logic, content or deployment configuration was changed.

Evidence logs and machine-readable details are stored locally under `tmp/security-review-2026-12-16/`. The generated build marker identifies the pre-commit parent and marks the working tree modified, as expected for this local candidate build. CI on Dev-only pushes is not configured in the existing workflow; the equivalent local release checks above were executed. A future PR must also pass Linux CI before merging.

The latest separately measured live baseline was mobile 99 / desktop 99 at 22:48 IST on 16 December 2026. This is a baseline for the currently deployed release, not a measured score for these unpublished patches. A fresh Hostinger scan and live performance measurement require a later separately authorized deployment.
