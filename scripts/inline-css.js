const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CSS_PATH = path.join(ROOT, 'css/tailwind.min.css');
const TARGETS = [
  'index.html',
  'en/index-en.html',
  'fr/index-fr.html',
];

const css = fs.readFileSync(CSS_PATH, 'utf8').trim();
const inlineBlock = `<style id="tw-inline">${css}</style>`;

const linkRegex = /<link\s+rel="stylesheet"\s+href="(?:\.\.\/)?css\/tailwind\.min\.css"\s*>/;
const existingInline = /<style id="tw-inline">[\s\S]*?<\/style>/;

let updated = 0;
for (const rel of TARGETS) {
  const file = path.join(ROOT, rel);
  let html = fs.readFileSync(file, 'utf8');

  if (existingInline.test(html)) {
    html = html.replace(existingInline, inlineBlock);
  } else if (linkRegex.test(html)) {
    html = html.replace(linkRegex, inlineBlock);
  } else {
    console.warn(`[inline-css] no tailwind link or inline block found in ${rel}`);
    continue;
  }

  fs.writeFileSync(file, html);
  updated++;
  console.log(`[inline-css] inlined into ${rel}`);
}

console.log(`[inline-css] done (${updated}/${TARGETS.length} files)`);
