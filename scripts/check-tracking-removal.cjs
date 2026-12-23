/* eslint-disable @typescript-eslint/no-require-imports -- Verify removed tracking integrations stay disconnected. */
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
function inspect(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) inspect(file);
    else if (/\.(?:tsx?|js)$/.test(entry.name)) {
      const source = fs.readFileSync(file, 'utf8');
      assert.doesNotMatch(source, /G-LB0LPMFZXJ|NEXT_PUBLIC_GA_ID|googletagmanager\.com|google-analytics\.com|msvalidate\.01|google-site-verification|BingSiteAuth|window\.gtag/, file);
    }
  }
}
inspect(path.join(root, 'src'));
assert.doesNotMatch(fs.readFileSync(path.join(root, 'next.config.ts'), 'utf8'), /googletagmanager\.com|google-analytics\.com|analytics\.google\.com|config\/analytics/);
for (const file of ['src/config/analytics.ts', 'src/components/consent/Analytics.tsx', 'src/components/consent/WebVitals.tsx']) {
  assert.ok(!fs.existsSync(path.join(root, file)), file + ' must remain removed');
}
console.log('Tracking removal checks passed: old GA4 loader/ID and Google/Bing HTML verification hooks absent. DNS and external account ownership are separate, unverified here.');
