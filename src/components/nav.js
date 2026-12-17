import { site } from '../content.js';
import { brand, icon } from './icons.js';

export function header() {
  const links = site.nav
    .map((l) => `<li><a class="nav__link" href="${l.href}">${l.label}</a></li>`)
    .join('\n        ');

  const mobileLinks = site.nav
    .map(
      (l, i) =>
        `<li style="--i:${i}"><a class="mmenu__link" href="${l.href}"><span class="mmenu__index">0${i + 1}</span><span class="mmenu__label">${l.label}</span></a></li>`
    )
    .join('\n        ');

  return `<header class="header" data-header>
  <div class="header__inner">
    ${brand({ size: 38 })}
    <nav class="nav" aria-label="Primary">
      <ul class="nav__list">
        ${links}
      </ul>
    </nav>
    <div class="header__actions">
      <a class="btn btn--primary btn--sm" href="#contact">
        <span>Start a project</span>
        ${icon('arrowUpRight', 'btn__icon')}
      </a>
      <button class="burger" type="button" aria-expanded="false" aria-controls="mobile-menu" data-burger>
        <span class="burger__label">Menu</span>
        <span class="burger__lines" aria-hidden="true"><i></i><i></i></span>
      </button>
    </div>
  </div>
</header>

<div class="mmenu" id="mobile-menu" data-mmenu hidden>
  <div class="mmenu__inner">
    <p class="mmenu__eyebrow">${site.tagline} - Egypt</p>
    <nav aria-label="Mobile">
      <ul class="mmenu__list">
        ${mobileLinks}
      </ul>
    </nav>
    <div class="mmenu__foot">
      <a class="btn btn--primary" href="#contact"><span>Let's Work Together</span>${icon('arrowUpRight', 'btn__icon')}</a>
      <p class="mmenu__tag">Together We Make It</p>
    </div>
  </div>
</div>`;
}
