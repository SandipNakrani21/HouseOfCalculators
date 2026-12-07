/* eslint-disable @typescript-eslint/no-require-imports -- Component regression checks run in Node.js. */
const assert = require('node:assert/strict');
const Module = require('node:module');
const { JSDOM } = require('jsdom');
const React = require('react');
const { createRoot } = require('react-dom/client');
require('./load-typescript.cjs');

process.env.NEXT_PUBLIC_GA_ID = 'G-LB0LPMFZXJ';
process.env.NEXT_PUBLIC_ADSTERRA_ENABLED = 'true';
global.IS_REACT_ACT_ENVIRONMENT = true;
const originalLoad = Module._load;
Module._load = function (name, ...args) {
  if (name === 'next/link') return { __esModule: true, default: ({ children, ...props }) => React.createElement('a', props, children) };
  if (name === 'next/navigation') return { usePathname: () => '/en-us' };
  if (name === '@/lib/locale-context') return { useLocale: () => ({ t: key => key, language: { code: 'en' }, locale: { path: 'en-us' } }) };
  return originalLoad.call(this, name, ...args);
};

async function scenario(run, url = 'https://example.test/en-us?private=input#secret') {
  for (const name of Object.keys(require.cache)) {
    if (/[/\\]src[/\\](components[/\\]consent|lib[/\\](consent-state|preferences))/.test(name)) delete require.cache[name];
  }
  // No external scripts or network requests execute in these component checks.
  const dom = new JSDOM('<div id="root"></div>', { url });
  global.window = dom.window;
  global.document = dom.window.document;
  global.location = dom.window.location;
  window.dataLayer = [];
  window.gtag = function () { window.dataLayer.push(Array.from(arguments)); };
  global.HTMLElement = dom.window.HTMLElement;
  global.Event = dom.window.Event;
  const { AnalyticsConsent, FirstVisitConsent, PrivacyChoices } = require('../src/components/consent/ConsentBanner.tsx');
  const { Analytics } = require('../src/components/consent/Analytics.tsx');
  const root = createRoot(document.getElementById('root'));
  const events = () => window.dataLayer.filter(row => row[0] === 'event');
  const click = async key => {
    // The modal makes the notice behind it inert in a browser.
    const scope = document.querySelector('[role="dialog"]') ?? document;
    const button = [...scope.querySelectorAll('button')].find(item => item.textContent === key);
    assert.ok(button, `Missing ${key}`);
    await React.act(async () => button.click());
  };
  try {
    const render = () => root.render(React.createElement(React.Fragment, null, React.createElement(AnalyticsConsent), React.createElement(FirstVisitConsent), React.createElement(PrivacyChoices), React.createElement(Analytics)));
    await React.act(async () => render());
    await run({ click, events, render });
  } finally {
    await React.act(async () => root.unmount());
    dom.window.close();
  }
}
(async () => {
  await scenario(async ({ click, events }) => {
    assert.equal(document.getElementById('ga-loader'), null);
    assert.equal(document.querySelector('[role="dialog"]'), null);
    await click('consent.manage');
    assert.ok(document.querySelector('[role="dialog"] details'));
    assert.equal(events().length, 0);
    await click('consent.acceptWithStats');
    assert.ok(document.getElementById('ga-loader'));
    assert.equal(events().length, 1);
    assert.equal(events()[0][2].page_location, 'https://example.test/en-us');
    assert.equal(window.dataLayer.find(row => row[0] === 'config')[2].campaign_source, undefined);
    assert.equal(window.adsbygoogle, undefined);
    document.cookie = '_ga=test; path=/';
    assert.equal(document.querySelector('[role="dialog"]'), null, 'Accept closes the footer dialog');
    assert.equal(document.querySelector('aside'), null, 'A saved choice hides the first-visit notice');
    await click('consent.manage');
    await click('consent.rejectWithStats');
    assert.equal(document.querySelector('[role="dialog"]'), null, 'Reject closes the footer dialog');
    assert.equal(window['ga-disable-G-LB0LPMFZXJ'], true);
    assert.ok(!document.cookie.includes('_ga='));
    assert.equal(events().length, 1);
  });
  await scenario(async ({ click, events, render }) => {
    assert.ok(document.querySelector('aside'), 'A new visitor sees the notice');
    await click('consent.rejectWithStats');
    assert.equal(document.querySelector('aside'), null, 'Reject dismisses the notice');
    assert.equal(document.getElementById('ga-loader'), null);
    assert.equal(events().length, 0);
    assert.equal(require('../src/lib/preferences.ts').readConsent(), 'denied');
    await React.act(async () => render());
    assert.equal(document.querySelector('aside'), null, 'The saved rejection survives rerender');
    await click('consent.manage');
    await click('consent.acceptWithStats');
    assert.equal(document.querySelector('[role="dialog"]'), null);
    assert.equal(events().length, 1, 'Changing to accept sends the current page view');
    assert.ok(!document.cookie.includes('hoc_adsterra_v1'), 'Analytics acceptance does not grant advertising');
  });
  await scenario(async ({ click, events }) => {
    Object.defineProperty(document, 'cookie', { configurable: true, get: () => '', set: () => {} });
    await click('consent.acceptWithStats');
    assert.ok(document.querySelector('aside [role="alert"]'), 'Blocked storage has visible feedback');
    assert.equal(document.getElementById('ga-loader'), null);
    assert.equal(events().length, 0);
    delete document.cookie;
    await click('consent.acceptWithStats');
    assert.equal(document.querySelector('aside'), null, 'Retry after storage recovery dismisses the notice');
    assert.equal(events().length, 1);
  });
  await scenario(async ({ click, events }) => {
    await click('consent.manage');
    document.querySelector('details').open = true;
    await click('Allow Adsterra ads');
    assert.ok(!document.querySelector('[role="dialog"]'), 'Advertising acceptance closes the dialog');
    assert.equal(require('../src/lib/preferences.ts').readConsent(), null, 'Advertising acceptance does not grant analytics');
    assert.equal(events().length, 0);
    await click('consent.manage');
    document.querySelector('details').open = true;
    await click('Reject / revoke Adsterra');
    assert.ok(!document.querySelector('[role="dialog"]'), 'Advertising rejection closes the dialog');
    assert.equal(events().length, 0);
    await click('consent.manage');
    document.querySelector('details').open = true;
    Object.defineProperty(document, 'cookie', { configurable: true, get: () => '', set: () => {} });
    await click('Allow Adsterra ads');
    assert.ok(document.querySelector('[role="dialog"] details [role="alert"]'), 'Advertising storage failures have visible feedback');
    delete document.cookie;
    await click('Allow Adsterra ads');
    assert.ok(!document.querySelector('[role="dialog"]'), 'Advertising storage recovery closes the dialog');
  });
  await scenario(async ({ click, events }) => {
    assert.equal(window.dataLayer.some(row => row[0] === 'config'), false);
    await click('consent.manage');
    await click('consent.acceptWithStats');
    const config = window.dataLayer.find(row => row[0] === 'config')[2];
    assert.equal(config.campaign_source, 'chatgpt.com');
    assert.equal(config.campaign_medium, 'referral');
    assert.equal(config.page_location, 'https://example.test/en-us');
    assert.equal(events()[0][2].page_location, config.page_location);
    assert.doesNotMatch(JSON.stringify(window.dataLayer), /private|secret|utm_campaign/);
  }, 'https://example.test/en-us?utm_source=chatgpt.com&utm_campaign=private#secret');
  console.log('Analytics consent checks passed: opt-in, revocation, sanitized URLs and ChatGPT source attribution.');
})().catch(error => { console.error(error); process.exitCode = 1; });
