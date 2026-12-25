/* eslint-disable @typescript-eslint/no-require-imports -- Generated compiler-cache cleanup runs in Node. */
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const nextRoot = path.join(root, '.next');
const cacheRoot = path.join(nextRoot, 'cache');
if (!fs.existsSync(path.join(nextRoot, 'BUILD_ID'))) throw new Error('A successful production build is required.');
for (const dir of [nextRoot, ...(fs.existsSync(cacheRoot) ? [cacheRoot] : [])]) {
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
const devRoot = path.resolve(nextRoot, 'dev');
if (fs.existsSync(devRoot) && !fs.existsSync(path.join(devRoot, 'lock'))) {
  if (fs.lstatSync(devRoot).isSymbolicLink() || !fs.realpathSync(devRoot).startsWith(fs.realpathSync(nextRoot) + path.sep)) {
    throw new Error('Unexpected development-output link.');
  }
  measure(devRoot);
  targets.push(devRoot);
}
for (const compiler of ['webpack', 'swc']) {
  const target = path.resolve(cacheRoot, compiler);
  if (!target.startsWith(cacheRoot + path.sep) || path.dirname(target) !== cacheRoot) throw new Error('Invalid compiler-cache path.');
  if (!fs.existsSync(target)) continue;
  if (fs.lstatSync(target).isSymbolicLink() || !fs.realpathSync(target).startsWith(fs.realpathSync(cacheRoot) + path.sep)) throw new Error('Unexpected compiler-cache link.');
  measure(target);
  targets.push(target);
}
for (const target of targets) fs.rmSync(target, { recursive: true, force: true });
console.log(JSON.stringify({ removedBuildCacheBytes: bytes, files, targets }));

// components/ui/Link never prefetches, so the per-segment prefetch files are unused. Kept: every page, its data and metadata.
const appRoots = [path.join(nextRoot, 'server', 'app'), path.join(nextRoot, 'standalone', '.next', 'server', 'app')].filter(dir => fs.existsSync(dir));
let segmentFolders = 0;
let emptyFolders = 0;
function dropSegments(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isSymbolicLink()) throw new Error('Unexpected link in the build.');
    if (entry.isDirectory()) {
      if (entry.name.endsWith('.segments')) { fs.rmSync(file, { recursive: true, force: true }); segmentFolders++; continue; }
      dropSegments(file);
      if (!fs.readdirSync(file).length) { fs.rmdirSync(file); emptyFolders++; }
    } else if (entry.name.endsWith('.meta')) {
      const meta = JSON.parse(fs.readFileSync(file, 'utf8'));
      if (meta.segmentPaths?.length) fs.writeFileSync(file, JSON.stringify({ ...meta, segmentPaths: [] }));
    }
  }
}
for (const dir of appRoots) dropSegments(dir);
console.log(JSON.stringify({ segmentFolders, emptyFolders }));
