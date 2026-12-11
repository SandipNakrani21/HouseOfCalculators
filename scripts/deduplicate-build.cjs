/* eslint-disable @typescript-eslint/no-require-imports -- Deduplicate immutable generated runtime data. */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
function deduplicateBuild(buildRoot = path.resolve(root, '.next')) {
const resolved = path.resolve(buildRoot);
const allowed = resolved === path.join(root, '.next') ||
  (path.relative(path.join(root, 'dist'), resolved).split(path.sep).length === 2 &&
   path.basename(path.dirname(resolved)).startsWith('deploy-') && path.basename(resolved) === '.next');
if (!allowed || !fs.realpathSync(resolved).startsWith(fs.realpathSync(root) + path.sep)) throw new Error('Refusing deduplication outside a build or packaged release.');
buildRoot = resolved;
const manifest = JSON.parse(fs.readFileSync(path.join(buildRoot, 'prerender-manifest.json'), 'utf8'));
// Never share files that ISR could rewrite in place.
if (Object.values(manifest.routes).some(route => route.initialRevalidateSeconds !== false)) {
  console.log(JSON.stringify({ skipped: 'Build contains revalidating routes; files left independent.' }));
  return { skipped: 'Build contains revalidating routes; files left independent.' };
}
const target = path.join(buildRoot, 'server', 'app');
if (fs.lstatSync(target).isSymbolicLink() || !fs.realpathSync(target).startsWith(fs.realpathSync(buildRoot) + path.sep)) throw new Error('Generated data must stay inside .next.');
const seen = new Map();
let sharedFiles = 0, sharedBytes = 0, alreadyShared = 0, unsupported = 0;
function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isSymbolicLink()) throw new Error('Unexpected link in generated data.');
    if (entry.isDirectory()) { walk(file); continue; }
    if (!/\.(?:rsc|body)$/.test(entry.name)) continue;
    const bytes = fs.readFileSync(file);
    const hash = crypto.createHash('sha256').update(bytes).digest('hex');
    const original = seen.get(hash);
    if (!original) { seen.set(hash, file); continue; }
    if (!bytes.equals(fs.readFileSync(original))) throw new Error('Hash collision in generated data.');
    const stat = fs.statSync(file, { bigint: true }), source = fs.statSync(original, { bigint: true });
    if (stat.ino === source.ino && stat.dev === source.dev) { alreadyShared++; continue; }
    const temporary = file + '.dedup-' + process.pid;
    if (fs.existsSync(temporary)) throw new Error('Unexpected temporary output: ' + temporary);
    try {
      fs.linkSync(original, temporary);
      fs.renameSync(temporary, file);
    } catch (error) {
      if (fs.existsSync(temporary)) fs.unlinkSync(temporary);
      if (['EPERM', 'EACCES', 'ENOTSUP', 'EXDEV', 'EMLINK'].includes(error.code)) { unsupported++; continue; }
      throw error;
    }
    sharedFiles++; sharedBytes += Number(stat.size);
  }
}
walk(target);
const report = { sharedFiles, sharedBytes, alreadyShared, unsupported, note: 'Hard links preserve every path and byte. Actual inode savings require deployment to preserve links; provider counters may count paths instead.' };
fs.writeFileSync(path.join(buildRoot, 'storage-deduplication.json'), JSON.stringify(report, null, 2) + '\n');
return report;
}
module.exports = { deduplicateBuild };
if (require.main === module) console.log(JSON.stringify(deduplicateBuild()));
