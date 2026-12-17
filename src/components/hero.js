import { site } from '../content.js';
import { icon } from './icons.js';

export function hero(t, L) {
  const lines = t.hero.headline
    .map((line, i) => {
      const serif = i === t.hero.headline.length - 1 ? ' is-serif' : '';
      return `<span class="hero__line"><span class="hero__lineInner${serif}">${line}</span></span>`;
    })
    .join('\n          ');

  const chips = t.hero.chips
    .map((c, i) => `<li class="visual__chip visual__chip--${i + 1}">${c}</li>`)
    .join('\n        ');

  return `<section class="hero" id="top-${L.lang}">
  <div class="hero__backdrop" aria-hidden="true">
    <span class="hero__blob hero__blob--1"></span>
    <span class="hero__blob hero__blob--2"></span>
    <span class="hero__grid"></span>
  </div>
  <div class="container hero__inner">
    <div class="hero__copy">
      <p class="eyebrow" data-hero="eyebrow"><span class="eyebrow__dot"></span>${t.hero.eyebrow}</p>
      <h1 class="hero__title">
          ${lines}
      </h1>
      <p class="hero__support" data-hero="support">${t.hero.support}</p>
      <div class="hero__actions" data-hero="actions">
        <a class="btn btn--primary" href="${t.hero.primaryCta.href}-${L.lang}">
          <span>${t.hero.primaryCta.label}</span>${icon('arrowUpRight', 'btn__icon')}
        </a>
        <a class="btn btn--ghost" href="${t.hero.secondaryCta.href}-${L.lang}">
          <span>${t.hero.secondaryCta.label}</span>${icon('arrow', 'btn__icon')}
        </a>
      </div>
    </div>

    <div class="hero__visual" data-hero="visual" data-parallax="0.06">
      <div class="visual">
        <span class="visual__halo" aria-hidden="true"></span>
        <span class="visual__orbit" aria-hidden="true"></span>
        <canvas class="visual__canvas" data-hero-canvas aria-hidden="true"></canvas>
        <div class="visual__card visual__card--mark" data-float="1">
          <img src="./assets/img/logo-mark.png" alt="Win Win Agency logo mark" width="400" height="400" fetchpriority="high" decoding="async">
        </div>
        <div class="visual__card visual__card--tag" data-float="0.6">
          <span class="visual__tagTop">${t.hero.taglineTop}</span>
          <span class="visual__tagBottom">${t.hero.taglineBottom}</span>
          <span class="visual__tagDot" aria-hidden="true"></span>
        </div>
        <div class="visual__badge" data-float="0.35" aria-hidden="true">
          <svg viewBox="0 0 140 140" class="visual__badgeSvg">
            <defs><path id="badgeCircle-${L.lang}" d="M70,70 m-52,0 a52,52 0 1,1 104,0 a52,52 0 1,1 -104,0"></path></defs>
            <text><textPath href="#badgeCircle-${L.lang}" startOffset="0">TOGETHER · WE · MAKE · IT · WIN WIN ·</textPath></text>
          </svg>
          <span class="visual__badgeCore">${icon('spark')}</span>
        </div>
        <ul class="visual__chips" aria-hidden="true">
        ${chips}
        </ul>
      </div>
    </div>
  </div>
</section>

<div class="marquee" aria-hidden="true">
  <div class="marquee__track">
    ${[0, 1].map(() => `<span class="marquee__group">${t.marquee.map((m) => `<span class="marquee__item">${m}<i class="marquee__dot"></i></span>`).join('')}</span>`).join('')}
  </div>
</div>`;
}
