/* eslint-disable @typescript-eslint/no-require-imports -- Build-time asset generator. */
require('./load-typescript.cjs');
const fs = require('node:fs');
const { createElement } = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const lucide = require('lucide-react');
const { ICON_NAMES } = require('../src/lib/visuals.ts');
const license = fs.readFileSync('node_modules/lucide-react/LICENSE', 'utf8').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const symbols = ICON_NAMES.map(name => {
  if (!lucide[name]) throw new Error('Missing icon: ' + name);
  const svg = renderToStaticMarkup(createElement(lucide[name]));
  return '<symbol id="' + name + '" viewBox="0 0 24 24">' + svg.replace(/^<svg[^>]*>|<\/svg>$/g, '') + '</symbol>';
});
const output = '<svg xmlns="http://www.w3.org/2000/svg"><metadata>' + license + '</metadata>' + symbols.join('') + '</svg>\n';
const target = 'public/icons/ui.svg';
if (process.argv.includes('--check')) {
  if (!fs.existsSync(target) || fs.readFileSync(target, 'utf8') !== output) throw new Error('Icon sprite is stale. Run npm run metadata.');
} else {
  fs.mkdirSync('public/icons', { recursive: true });
  fs.writeFileSync(target, output);
}
console.log('Shared SVG symbols: ' + symbols.length);
