#!/usr/bin/env node
/**
 * Regenerates src/styles/fonts.css and src/assets/fonts/*.woff2 from Google Fonts.
 * Only the latin subset is downloaded.
 */
import fs from 'node:fs';
import path from 'node:path';

const URL_CSS =
  'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Instrument+Serif:ital@0;1&family=Manrope:wght@400..700&display=swap';
const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0 Safari/537.36';

const css = await (await fetch(URL_CSS, { headers: { 'User-Agent': UA } })).text();
const outDir = 'src/assets/fonts';
fs.mkdirSync(outDir, { recursive: true });
const faces = [];

for (const part of css.split('/* ').slice(1)) {
  if (part.slice(0, part.indexOf('*/')).trim() !== 'latin') continue;
  const block = part.slice(part.indexOf('*/') + 2);
  const url = block.match(/url\((https:[^)]+)\)/)[1];
  const family = block.match(/font-family: '([^']+)'/)[1];
  const weight = block.match(/font-weight: ([^;]+);/)[1];
  const style = block.match(/font-style: ([^;]+);/)[1];
  const slug = `${family.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${style}-${weight.replace(/\s+/g, '_')}`;
  const file = path.join(outDir, `${slug}.woff2`);
  const res = await fetch(url);
  fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  faces.push(
    `@font-face{font-family:'${family}';font-style:${style};font-weight:${weight};font-display:swap;src:url('../fonts/${slug}.woff2') format('woff2')}`
  );
  console.log('saved', file);
}
fs.writeFileSync('src/styles/fonts.css', `/* Self-hosted webfonts (latin subset). Regenerate with: node tools/fetch-fonts.mjs */\n${faces.join('\n')}\n`);
console.log('wrote src/styles/fonts.css');
