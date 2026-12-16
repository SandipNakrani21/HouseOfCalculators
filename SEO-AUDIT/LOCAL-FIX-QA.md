# Local fixes QA — 16 December 2026

Status: implemented changes passed the checks below. Remaining external and broader review work is listed separately; this is not a claim that every audit opportunity is solved.

- `npm run check`: passed, including lint, TypeScript, dictionary readiness, consent checks, 26 numerical fixtures and 7,207 exact Polish rounding cases. Three pre-existing warnings in old audit scripts; zero errors.
- `npm run build`: passed; 3,936 routes generated. Postbuild cache trim passed. Windows hard-link deduplication reported unsupported; no storage/inode savings are claimed.
- Generated HTML: 53 pages across12 locales passed title/H1/canonical, JSON-LD parse, source-label and translated Italy-method checks. Release marker contains commit/build time and dirty-source state.
-100 client chunks checked: new Italy explanation and source registry absent. New explanatory strings excluded from client dictionaries. Homepage script count unchanged15; estimated gzip delta+37bytes. English dictionary gzip increase about0.2KB.
- Contrast:10 semantic foreground/background pairs, muted text on page/tint and dark-band eyebrow all calculate above4.5:1. This is not a full computed-style axe/Lighthouse re-scan.
- Native-browser responsive observation at390,768,1440CSS px: Sales Tax and homepage layout, Italy content/result/source wrapping inspected. No visible page-wide overflow in these observations. Not every changed content page was manually inspected at every width.
- Italy input changed60000→70000 and returned to60000; result updated from annual net37835.50 to42954.67 at70000. Console at localhost showed HMR connected and normal dev messages, without the earlier loopback-origin errors.
- Initial127.0.0.1 requests caused Next.js dev-origin HMR/font403 errors. Localhost succeeded. This was an audit-environment URL mismatch, not a reproduced production failure; no security rule was weakened.
- HTTP check evidence: `tmp/seo-fixes-2026-12-16/http-qa.json`; checks changed routes and intentional404. Build/check logs and detailed evidence remain in the same folder.

## Limits and pending work

Fresh production speed/SEO/AI-scanner results cannot test unpublished changes. No live deploy authorized. No all-page keyboard/screen-reader certification, every calculator branch, native translation review or all-country legal validation claimed. Phone/address/profiles remain deferred; hosting redirect is not changed. Remaining source documents with unavailable titles keep exact path labels rather than invented names. No Main push, remote branch push or hosting action was performed.
