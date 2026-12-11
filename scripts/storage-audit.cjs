/* eslint-disable @typescript-eslint/no-require-imports -- Read-only deployment storage inventory. */
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
function measure(directory) { return measureWithSharedSet(directory, new Set()); }
function measureWithSharedSet(directory, seen) {
  const result = { bytes: 0, files: 0, directories: 0, links: 0, uniqueFileBytes: 0, uniqueFiles: 0 };

  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isSymbolicLink()) result.links++;
    else if (entry.isDirectory()) {
      const child = measureWithSharedSet(file, seen);
      for (const key of Object.keys(result)) result[key] += child[key];
      result.directories++;
    } else {
      const stat = fs.statSync(file, { bigint: true });
      result.bytes += Number(stat.size); result.files++;
      const inode = `${stat.dev}:${stat.ino}`;
      if (!seen.has(inode)) { seen.add(inode); result.uniqueFiles++; result.uniqueFileBytes += Number(stat.size); }
    }
  }
  return result;
}
const directories = ['.next/server', '.next/static', '.next/standalone', '.next/dev', '.next/cache', 'node_modules', 'public', 'src'];
const rows = directories.filter(dir => fs.existsSync(path.join(root, dir))).map(directory => {
  const result = measure(path.join(root, directory));
  return { directory, ...result, entries: result.files + result.directories + result.links, MiB: +(result.bytes / 1048576).toFixed(2) };
});
console.log(JSON.stringify({ scope: 'Local build; hosting account totals also include other sites, logs and backups.', rows }, null, 2));
