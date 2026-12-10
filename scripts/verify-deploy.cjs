/* eslint-disable @typescript-eslint/no-require-imports -- Verify the built Node runtime. */
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const buildId = fs.readFileSync(path.join(root, '.next/BUILD_ID'), 'utf8').trim();
if (!/^[\w-]+$/.test(buildId)) throw new Error('Invalid build ID');
const hostBuild = process.argv.includes('--host');
const cwd = hostBuild ? root : path.join(root, 'dist', `deploy-${buildId}-${process.platform}-${process.arch}`);
const runtimeCache = path.resolve(cwd, '.next/cache');
const hadRuntimeCache = fs.existsSync(runtimeCache);
const port = 3102;
const serverArgs = hostBuild
  ? [require.resolve('next/dist/bin/next'), 'start', '--port', String(port), '--hostname', '127.0.0.1']
  : ['server.js'];
const server = spawn(process.execPath, serverArgs, {
  cwd, env: { ...process.env, NODE_ENV: 'production', PORT: String(port), HOSTNAME: '127.0.0.1' },
  stdio: ['ignore', 'pipe', 'pipe'],
});
let log = '';
server.stdout.on('data', chunk => { log += chunk; });
server.stderr.on('data', chunk => { log += chunk; });
async function main() {
  const base = `http://127.0.0.1:${port}`;
  let ready = false;
  for (let i = 0; i < 100; i++) {
    try { ready = (await fetch(base + '/.well-known/release.json')).ok; } catch {}
    if (ready) break;
    if (server.exitCode !== null) throw new Error(log);
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  assert.ok(ready, 'Built runtime starts');
  const builtConfig = JSON.parse(fs.readFileSync(path.join(cwd, '.next/required-server-files.json'), 'utf8')).config;
  assert.equal(builtConfig.output, hostBuild ? undefined : 'standalone', 'Correct deployment mode');
  if (hostBuild) assert.ok(!fs.existsSync(path.join(cwd, '.next/standalone')), 'No duplicate standalone output');
  for (const route of ['/robots.txt', '/sitemap.xml', '/sitemaps/en-us.xml']) {
    assert.equal((await fetch(base + route)).status, 200, route);
  }
  assert.equal((await fetch(base + '/en-us/not-a-real-storage-qa-page')).status, 404, 'Missing route remains a 404');
  const locales = ['en-us', 'en-gb', 'de-de', 'fr-fr', 'es-es', 'pt-br', 'ru-ru', 'tr-tr', 'ja-jp', 'zh-cn', 'it-it', 'nl-nl'];
  let checked = 0;
  for (const locale of locales) {
    for (const route of ['', '/calculators/finance/mortgage', '/countries/us/salary', '/converters/length', '/calculators/finance/loan', '/tools/date-time/working-days']) {
      const response = await fetch(base + '/' + locale + route, { redirect: 'manual' });
      assert.equal(response.status, 200, locale + route);
      const html = await response.text();
      assert.match(html, new RegExp(`<html[^>]*lang="${locale}"`, 'i'), 'Correct document language');
      assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1, 'Exactly one server-rendered heading');
      if (route.includes('mortgage') || route.includes('salary')) {
        assert.ok(html.includes('<fieldset') && html.includes('result-box'), 'Calculator inputs/results are server rendered');
      }
      assert.ok(!html.includes('"dictionary":{'), 'Dictionary is not repeated in the page payload');
      checked++;
    }
  }
  const html = await (await fetch(base + '/en-us/countries/us/salary')).text();
  const scripts = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(match => match[1]).filter(url => url.startsWith('/_next/'));
  for (const script of scripts) assert.equal((await fetch(base + script)).status, 200, script);
  const styles = [...html.matchAll(/<link[^>]+href="([^"]+)"/g)].map(match => match[1]).filter(url => url.startsWith('/_next/') && url.endsWith('.css'));
  assert.ok(styles.length > 0, 'Page has stylesheet assets');
  for (const style of styles) assert.equal((await fetch(base + style)).status, 200, style);
  // These Turkish routes appeared in the historical 5xx examples. Exercise
  // real flight/prefetch responses, not only HTML with an _rsc query string.
  let rscRequests = 0;
  for (const route of ['/tr-tr/terms', '/tr-tr/calculators/finance/loan']) {
    for (const prefetch of [false, true]) {
      const flight = await fetch(base + route + '?_rsc=deploy-check', {
        headers: { RSC: '1', ...(prefetch ? { 'Next-Router-Prefetch': '1' } : {}) },
        signal: AbortSignal.timeout(15000),
      });
      assert.equal(flight.status, 200, `${route} RSC`);
      assert.match(flight.headers.get('content-type') ?? '', /^text\/x-component/);
      assert.ok((await flight.text()).length > 0, 'Nonempty RSC response');
      rscRequests++;
    }
  }
  // Older cached HTML can retain optimizer URLs from the previous release.
  // Check the original 750px logos as well as the current responsive widths.
  let images = 0;
  for (const logo of ['logo.webp', 'logo-on-dark.webp']) {
    for (const width of [640, 750, 828]) {
      const image = await fetch(base + `/_next/image?url=%2Fbrand%2F${logo}&w=${width}&q=75`);
      assert.equal(image.status, 200, `${logo} at ${width}px`);
      assert.match(image.headers.get('content-type') ?? '', /^image\//);
      assert.ok((await image.arrayBuffer()).byteLength > 0, 'Nonempty optimized image');
      images++;
    }
  }
  const release = await (await fetch(base + '/.well-known/release.json')).json();
  console.log(JSON.stringify({ buildId, mode: hostBuild ? 'host' : 'standalone', routes: checked, scripts: scripts.length, styles: styles.length, rscRequests, images, release, status: 'PASS' }, null, 2));
}
main().catch(error => { console.error(error, log); process.exitCode = 1; }).finally(async () => {
  if (server.pid && server.exitCode === null) {
    await new Promise(resolve => { server.once('exit', resolve); server.kill(); });
  }
  // Image regression checks must not leave their generated cache in the
  // release that CI archives. Preserve caches that existed before this check.
  if (!hadRuntimeCache) {
    const distRoot = path.resolve(root, 'dist') + path.sep;
    if (!path.resolve(cwd).startsWith(distRoot) || !runtimeCache.startsWith(path.resolve(cwd) + path.sep)) {
      throw new Error('Refusing to remove a cache outside the tested release.');
    }
    fs.rmSync(runtimeCache, { recursive: true, force: true });
  }
});
