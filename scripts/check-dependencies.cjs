/* eslint-disable @typescript-eslint/no-require-imports -- Cross-platform dependency security gate. */
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const lock = JSON.parse(fs.readFileSync(path.join(root, 'package-lock.json'), 'utf8'));
// Host scanner findings GHSA-8862-65x6-997w and GHSA-25qv-j4h4-x525
// were not yet returned by npm audit when reported. Keep a separate floor.
for (const [location, entry] of Object.entries(lock.packages || {})) {
  if (!/(?:^|\/)node_modules\/ws$/.test(location)) continue;
  const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(entry.version || '');
  if (!match || +match[1] !== 8 || +match[2] < 23 || (+match[2] === 23 && +match[3] < 4)) {
    throw new Error(`Review ws security floor: ${location} is ${entry.version}; verified baseline is 8.23.4.`);
  }
  const installedPath = path.join(root, location, 'package.json');
  if (!fs.existsSync(installedPath) || JSON.parse(fs.readFileSync(installedPath, 'utf8')).version !== entry.version) {
    throw new Error(`Installed ${location} differs from the lockfile; reinstall before security QA.`);
  }
}
const npmCli = process.env.npm_execpath;
if (!npmCli || !fs.existsSync(npmCli)) throw new Error('Run through npm run security:check.');
const audit = spawnSync(process.execPath, [npmCli, 'audit', '--json', '--include=dev', '--include=optional', '--include=peer'], {
  cwd: root, encoding: 'utf8', windowsHide: true, timeout: 120000, maxBuffer: 16 * 1024 * 1024,
});
if (audit.error) throw audit.error;
let report;
try { report = JSON.parse(audit.stdout); } catch { throw new Error('Dependency audit did not return a valid report; security QA incomplete.'); }
if (report.error || audit.status !== 0 || report.metadata?.vulnerabilities?.total !== 0) {
  console.error(JSON.stringify(report, null, 2));
  throw new Error('Security gate failed: resolve all reported vulnerabilities or audit availability errors before completion.');
}
console.log('Security gate passed: zero npm-reported vulnerabilities (including development/optional dependencies); ws floor verified. This is not a guarantee against unknown vulnerabilities or a live-host scan.');
