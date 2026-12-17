/** Page shell: head, SEO meta, Open Graph, JSON-LD and the load-intro overlay. */
export function renderPage({ site, body, jsonLd }) {
  const title = `${site.name} - Creative Digital Marketing Agency in Egypt`;
  const url = site.baseUrl ? site.baseUrl.replace(/\/$/, '') : '';
  const ogImage = `${url || '.'}/assets/img/og-cover.png`;

  return `<!DOCTYPE html>
<html lang="en" dir="ltr" data-lang="en">
<head>
<meta charset="utf-8">
<script>/* set the language before paint so there is no flash of the wrong one */
(function () {
  try {
    var saved = localStorage.getItem('ww-lang');
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
    var lang = saved || (String(nav).toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en');
    var h = document.documentElement;
    h.setAttribute('data-lang', lang);
    h.lang = lang;
    h.dir = lang === 'ar' ? 'rtl' : 'ltr';
  } catch (e) {}
})();</script>
<script>document.documentElement.classList.add('js')</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${site.description}">
<meta name="theme-color" content="#4A1968">
<meta name="color-scheme" content="light">
${url ? `<link rel="canonical" href="${url}/">` : ''}
<link rel="icon" href="./assets/img/favicon-32.png" sizes="32x32" type="image/png">
<link rel="icon" href="./assets/img/favicon-96.png" sizes="96x96" type="image/png">
<link rel="apple-touch-icon" href="./assets/img/apple-touch-icon.png">
<link rel="preload" href="./assets/fonts/bricolage-grotesque-normal-400_800.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="./assets/fonts/manrope-normal-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="./assets/css/main.css">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${site.description}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="en">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${site.description}">
<meta name="twitter:image" content="${ogImage}">
<script type="application/ld+json">${JSON.stringify(jsonLd, null, 2)}</script>
</head>
<body>
<div class="intro" data-intro aria-hidden="true">
  <div class="intro__inner">
    <img class="intro__mark" src="./assets/img/logo-mark.png" alt="" width="104" height="104" decoding="async">
    <span class="intro__rule"></span>
    <span class="intro__tag">Together We Make It</span>
  </div>
</div>
<a class="skip-link" href="#main">Skip to content</a>
<div class="progress" aria-hidden="true"><span class="progress__bar" data-progress></span></div>
${body}
<script src="./assets/vendor/gsap.min.js" defer></script>
<script src="./assets/vendor/ScrollTrigger.min.js" defer></script>
<script src="./assets/js/main.js" defer></script>
</body>
</html>
`;
}
