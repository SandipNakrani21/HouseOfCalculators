/* eslint-disable @typescript-eslint/no-require-imports -- Cross-platform production build entry point. */
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const args = process.argv.slice(2);
if (args.some(arg => arg !== '--standalone')) throw new Error('Usage: node scripts/build.cjs [--standalone]');
const revision = spawnSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8', windowsHide: true });
const commit = revision.status === 0 && /^[a-f0-9]{40}$/.test(revision.stdout.trim()) ? revision.stdout.trim() : '';
const changes = commit ? spawnSync('git', ['diff', '--quiet', 'HEAD', '--', 'src', 'scripts', 'next.config.ts', 'package.json', 'package-lock.json'], { windowsHide: true }) : null;
const untracked = commit ? spawnSync('git', ['ls-files', '--others', '--exclude-standard', '--', 'src', 'scripts'], { encoding: 'utf8', windowsHide: true }) : null;
const result = spawnSync(process.execPath, [require.resolve('next/dist/bin/next'), 'build', '--webpack'], {
  cwd: path.resolve(__dirname, '..'),
  env: {
    ...process.env,
    CALCULATOR_STANDALONE: args.includes('--standalone') ? '1' : '0',
    CALCULATOR_BUILD_COMMIT: commit,
    CALCULATOR_BUILD_TIME: new Date().toISOString(),
    CALCULATOR_BUILD_DIRTY: changes && untracked ? String(changes.status !== 0 || untracked.status !== 0 || !!untracked.stdout.trim()) : 'unknown',
  },
  stdio: 'inherit',
});
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
