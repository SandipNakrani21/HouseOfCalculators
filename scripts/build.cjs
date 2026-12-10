/* eslint-disable @typescript-eslint/no-require-imports -- Cross-platform production build entry point. */
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const args = process.argv.slice(2);
if (args.some(arg => arg !== '--standalone')) throw new Error('Usage: node scripts/build.cjs [--standalone]');
const result = spawnSync(process.execPath, [require.resolve('next/dist/bin/next'), 'build', '--webpack'], {
  cwd: path.resolve(__dirname, '..'),
  env: { ...process.env, CALCULATOR_STANDALONE: args.includes('--standalone') ? '1' : '0' },
  stdio: 'inherit',
});
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
