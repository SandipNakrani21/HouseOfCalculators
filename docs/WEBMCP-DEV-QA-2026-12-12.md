# WebMCP reliability fix — Dev only, 12 December 2026

The early page-link tool previously used Next Script `beforeInteractive`.
In Next.js 16.4.6 App Router, that produces a `__next_s` queue consumed by
the client bootstrap. A renderer unable to execute the framework bundles
therefore also missed the early tool.

The root layout now loads the small public script through a native script
tag, independently of that bootstrap. A versioned URL avoids reusing the
previous cached asset URL. Both early and catalogue registration contain
optional `modelContext` getter errors inside their existing error boundaries.
The full catalogue continues to register after hydration.

## Completed QA

- Project check: PASS, no errors; three existing lint warnings.
- Production build: PASS, 3,936 routes, build `V5UU9KivL6uwlkOXbVzbD`.
- Production runtime regression: PASS, 72 pages, 17 scripts, one stylesheet,
  four RSC responses and six images.
- Framework-bundles-unavailable simulation: old live HTML registered zero
  tools; fixed built HTML registered the early tool and returned Loan results.
- Throwing API getter, malformed inputs, limits, cancellation, unsupported
  browsers and registration failures: checked without breaking ordinary use.
- Native local production browser: both tools discovered; Loan page-link and
  Working Days catalogue calls succeeded; no console errors or warnings.

## Hostinger scanner remains pending

The live root homepage already registered both tools in a native browser,
and its catalogue call succeeded. Nevertheless the latest checked Hostinger
scan reported WebMCP 0/6 and score 90 with:

> No WebMCP tools registered on page load. (the rendered homepage returned an error)

No renderer stack trace, failing request or error code was exposed. The
bootstrap dependency is reproducible, but its role in Hostinger's private
renderer failure is not proven. Do not claim this scanner error resolved.

These changes are authorized for Dev only. Remaining steps require separate
deployment authorization: deploy the exact QA-passed fix, verify native live
tool discovery/invocation and console logs, then run a fresh Hostinger scan.
If it still fails, obtain the failed URL/status, renderer error/stack and
request identifier from Hostinger support; do not disable security protections
or make speculative changes merely to improve the score.

Organization telephone/address and external `sameAs` profiles remain deferred
until the owner supplies verified public details. They are separate scanner
findings and are not part of this fix.
