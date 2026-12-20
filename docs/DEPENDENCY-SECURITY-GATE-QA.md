# Dependency security QA — ws patch and completion gate

Scope: local Dev worktree. No commit, push, Main change or live deployment performed in this task.

## Finding and fix

The supplied hosting screenshot reports two high-severity findings for ws 8.23.2:
- GHSA-8862-65x6-997w
- GHSA-25qv-j4h4-x525

The screenshot requests 8.23.4. The npm registry independently confirmed that release is available. Updated only the existing transitive ws dependency (jsdom -> ws) from 8.23.2 to 8.23.4, including package-lock integrity metadata. No application/runtime dependency was added.

The initial npm audit returned zero despite the owner-provided findings. Therefore zero npm findings alone was insufficient: the security gate also enforces the separately reported ws patch baseline and checks installed/locked version agreement.

## Required future gate

- `npm run security:check`: checks the known ws baseline, then runs an online npm audit including dev, optional and peer dependencies. Any reported vulnerability, invalid report, registry error or timeout fails the check.
- `npm run check`: runs this gate first. Existing PR checks already call this command.
- AGENTS.md records the owner's mandatory security check before code completion, including owner-provided findings not yet indexed by npm. Local and live-host results must be distinguished.

## Verification

- Installed tree: jsdom 26.1.0 -> ws 8.23.4.
- Security gate: PASS, zero npm-reported vulnerabilities across all severities.
- Full npm run check: PASS (existing audit-document lint warnings; zero errors).
- Gate behavior: known vulnerable ws version rejected before network; positive advisory result rejected; registry-error response rejected; patched/zero result accepted.
- Ordinary local ws echo interoperability: PASS. No exploit or denial-of-service payloads used.
- Release build: PASS on retry; all 3,936 static outputs generated. An earlier interrupted/timeout run was stopped and is not counted as a pass.
- Final post-build online security gate: PASS, zero reported vulnerabilities; ws 8.23.4 verified.
- Final verification recorded at: 2026-12-20T13:55:30.422Z.

No application/UI code changed. Unknown vulnerabilities are not ruled out by an advisory scan. Hostinger's deployed installation and scanner result have not been changed or certified: a later authorized deployment and fresh scan are required to clear the live-host finding.
