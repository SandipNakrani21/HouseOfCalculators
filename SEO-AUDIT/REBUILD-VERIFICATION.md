# Rebuild verification - 16 December 2026

Rebuilt SEO implementation commit 76207dc37473171a09a2628834c4a3e3486f57c4 on Dev. No application build error was reproduced; no speculative source change was made.

- npm run check: passed, exit 0. Includes consent, 26 numerical fixtures, 7,207 Polish rounding cases, lint, TypeScript and i18n. Three pre-existing warnings in old QA scripts, zero lint errors.
- npm run build: passed, exit 0. Next.js 16.4.6 webpack compilation and TypeScript passed; all 3,936 routes generated; postbuild completed.
- Generated HTML QA: passed for 53 pages across 12 locales and 100 client chunks. Metadata, localized method, source labels and server-only text checks passed.
- Homepage static scripts: unchanged at 15; gzip estimate 225,590 bytes versus saved live baseline 225,553 bytes (+37 bytes). Not a fresh Lighthouse speed measurement.
- Postbuild removed 664,356,755 local cache bytes and shared 7,489 generated immutable files through hard links. Actual Hostinger disk/inode savings are not established by local results.
- Source diff versus Dev implementation commit: empty. Existing unrelated README and old audit changes left unstaged.

The first restricted-process attempt was interrupted by local Node/named-pipe access restrictions. Re-running with normal process access resolved the execution problem; this was not a website compilation failure.

Build output remains local and is not committed. Only the verification record is added after this rebuild. No Main merge or live deployment was performed. Existing live speed results remain historical until an authorized deployment and new live test.
