#!/usr/bin/env node
/**
 * Zero-dependency static build.
 * Renders src/ (content + components + styles + scripts) into the site root.
 *
 *   node build.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { site } from './src/content.js';
import { siteAr } from './src/content.ar.js';
import { renderPage } from './src/layout.js';
import { header } from './src/components/nav.js';
import { hero } from './src/components/hero.js';
import { about } from './src/components/about.js';
import { services } from './src/components/services.js';
import { work } from './src/components/work.js';
import { why } from './src/components/why.js';
import { process as processSection } from './src/components/process.js';
import { contact } from './src/components/contact.js';
import { footer } from './src/components/footer.js';

const root = process.cwd();
const rm = (p) => fs.rmSync(path.join(root, p), { recursive: true, force: true });
const mkdir = (p) => fs.mkdirSync(path.join(root, p), { recursive: true });
const copy = (from, to) => {
  mkdir(path.dirname(to));
  fs.copyFileSync(path.join(root, from), path.join(root, to));
};

// 1. clean generated output
for (const dir of ['assets/css', 'assets/js', 'assets/vendor']) rm(dir);
rm('assets/img');
mkdir('assets/css');
mkdir('assets/js');
mkdir('assets/vendor');

// 2. styles: fonts + main, one file to avoid a render-blocking @import
const fonts = fs.readFileSync(path.join(root, 'src/styles/fonts.css'), 'utf8');
const main = fs.readFileSync(path.join(root, 'src/styles/main.css'), 'utf8');
fs.writeFileSync(path.join(root, 'assets/css/main.css'), `${fonts}\n${main}`);

// 3. scripts + vendor
copy('src/scripts/main.js', 'assets/js/main.js');
copy('node_modules/gsap/dist/gsap.min.js', 'assets/vendor/gsap.min.js');
copy('node_modules/gsap/dist/ScrollTrigger.min.js', 'assets/vendor/ScrollTrigger.min.js');
copy('node_modules/three/build/three.module.min.js', 'assets/vendor/three.module.min.js');
copy('node_modules/three/build/three.core.min.js', 'assets/vendor/three.core.min.js');
copy('src/scripts/hero3d.js', 'assets/js/hero3d.js');

// 4. images + fonts (already optimised in src/assets)
fs.cpSync(path.join(root, 'src/assets/img'), path.join(root, 'assets/img'), { recursive: true });
fs.cpSync(path.join(root, 'src/assets/fonts'), path.join(root, 'assets/fonts'), { recursive: true });

// 5. markup
const LOCALES = [
  { lang: 'en', dir: 'ltr', t: site },
  { lang: 'ar', dir: 'rtl', t: siteAr },
];

const renderLocale = (loc) => `<div class="locale" data-locale="${loc.lang}" lang="${loc.lang}" dir="${loc.dir}">
${header(loc.t, loc)}
<main id="main-${loc.lang}">
${hero(loc.t, loc)}
${about(loc.t, loc)}
${services(loc.t, loc)}
${work(loc.t, loc)}
${why(loc.t, loc)}
${processSection(loc.t, loc)}
${contact(loc.t, loc)}
</main>
${footer(loc.t, loc)}
</div>`;

const body = LOCALES.map(renderLocale).join('\n');

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  description: site.description,
  slogan: site.tagline,
  ...(site.baseUrl ? { url: site.baseUrl.replace(/\/$/, '') } : {}),
  ...(site.baseUrl ? { logo: `${site.baseUrl.replace(/\/$/, '')}/assets/img/logo-mark.png` } : {}),
  sameAs: Object.values(site.contact.social).filter(Boolean),
};

fs.writeFileSync(path.join(root, 'index.html'), renderPage({ site, body, jsonLd }));

// 6. crawl files
fs.writeFileSync(path.join(root, 'robots.txt'), 'User-agent: *\nAllow: /\n');
if (site.baseUrl) {
  const u = site.baseUrl.replace(/\/$/, '');
  fs.writeFileSync(
    path.join(root, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${u}/</loc><changefreq>monthly</changefreq><priority>1.0</priority></url>\n</urlset>\n`
  );
}

const kb = (p) => Math.round(fs.statSync(path.join(root, p)).size / 1024);
console.log(`built index.html (${kb('index.html')} KB)`);
console.log(`built assets/css/main.css (${kb('assets/css/main.css')} KB)`);
