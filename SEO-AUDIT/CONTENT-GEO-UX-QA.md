# Content, GEO and UX improvement QA

Status: PASS within the scope below. Local Dev worktree only; no push/deployment.

Implemented:
- Guides display the existing brand publisher and link to About; visible check/correction guidance reuses the actual project policy, without asserting independent professional certification.
- About sections have stable check/correction anchors. Organization policy URLs and localized Article publishing-principle URLs point to these visible sections.
- Removed the three server-rendered editorial strings from client dictionary payloads. Across 16 dictionary modules: 3,491 gzip bytes saved; en-US: 627 raw / 207 gzip bytes saved.
- Country flag images start lazy and preload within 1,000px of the section. Native Chrome observed one initial flag request, then 22 near the section; caches were warm, so this is a request-scheduling result, not a cold-transfer or Lighthouse result.
- Country tooltip supports Escape dismissal, persistent pointer hover, scroll/resize dismissal and cleanup. Keyboard focus stops the translated row and waits a frame before measuring the focused flag, fixing a reproduced offscreen-focus issue.

QA scope:
- Functional DOM tests passed for deferred loading, observer cleanup, keyboard focus, Escape retention, hover persistence, leave, scroll, resize and fallback.
- Native desktop keyboard testing reproduced/fixed clipping; Australia and Japan focused visibly with correctly placed popovers.
- 390px homepage/guide layout and visible guide publisher checked. Tablet popup opening was not conclusively observed; no tablet tooltip certification claimed.
- Existing browser-profile font CSP/extension messages remained; security policy was not weakened. An intermediate JSX syntax mistake was fixed, then targeted lint and functional tests passed.
- A check/build overlap invalidated generated type inputs while TypeScript ran. Final full check must be run sequentially after build; this transient test orchestration failure is not treated as a code pass.

Not established: live score improvement, Google indexing recovery, native WebMCP certification, complete accessibility certification, expert review, external AI citations/referrals or field CWV. Missing owner facts remain deferred.

Final verification:
- npm run build:release: PASS; 3,936 static outputs.
- npm run check, sequentially after build: PASS; three pre-existing lint warnings, zero errors. Published dictionaries: 100% key coverage.
- Generated checks: 144 guides, 12 About pages, 12 homepages; publisher, visible policy matching, policy anchors and structured URLs all pass.
- Corpus: 3,744 HTML pages, 3,654 sitemap URLs, 47,442 alternate pairs and 282,786 internal links; zero detected issues/unreachable sitemap URLs; maximum link depth four.
- Homepage static script budget: 227,064 estimated gzip bytes across 15 scripts; +1,511 bytes against historical saved baseline, +339 against previous local candidate. Within 5KiB guard; this pass does not claim total JavaScript shrank.
- git diff --check for source/audit: PASS. No Main push, commit, live deployment or GSC mutation performed.

Score: 80.20 -> 81.05 (+0.85), same rubric. C1 +0.25, G3 +0.25, P4 +0.10, P5 +0.25. Content 67.5%; GEO 56.7%; Performance/UX 70.5%. Target 95 remains unmet; optimistic ceiling without eight wholly unverified points is 92. No score awarded for live speed, expert certification or external AI visibility.
