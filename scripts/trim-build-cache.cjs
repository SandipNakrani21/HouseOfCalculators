/* eslint-disable @typescript-eslint/no-require-imports -- Generated compiler-cache cleanup runs in Node. */
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const nextRoot = path.join(root, '.next');
const cacheRoot = path.join(nextRoot, 'cache');
if (!fs.existsSync(path.join(nextRoot, 'BUILD_ID'))) throw new Error('A successful production build is required.');
if (!fs.existsSync(cacheRoot)) { console.log('No production compiler cache to trim.'); process.exit(0); }
for (const dir of [nextRoot, cacheRoot]) {
  if (fs.lstatSync(dir).isSymbolicLink() || !fs.realpathSync(dir).startsWith(fs.realpathSync(root) + path.sep)) {
    throw new Error('Refusing cache cleanup outside the project.');
  }
}
let bytes = 0;
let files = 0;
function measure(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isSymbolicLink()) throw new Error('Unexpected link in compiler cache.');
    if (entry.isDirectory()) measure(file);
    else { bytes += fs.statSync(file).size; files++; }
  }
}
const targets = [];
// Preserve runtime image caches and all source/user files.
for (const compiler of ['webpack', 'swc']) {
  const target = path.resolve(cacheRoot, compiler);
  if (!target.startsWith(cacheRoot + path.sep) || path.dirname(target) !== cacheRoot) throw new Error('Invalid compiler-cache path.');
  if (!fs.existsSync(target)) continue;
  if (fs.lstatSync(target).isSymbolicLink() || !fs.realpathSync(target).startsWith(fs.realpathSync(cacheRoot) + path.sep)) throw new Error('Unexpected compiler-cache link.');
  measure(target);
  targets.push(target);
}
// Targets have been resolved and checked above; only disposable build caches are removed.
for (const target of targets) fs.rmSync(target, { recursive: true, force: true });
console.log(JSON.stringify({ removedCompilerCacheBytes: bytes, files, targets }));
