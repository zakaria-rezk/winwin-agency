import { site } from '../content.js';
import { brand, icon } from './icons.js';

export function header(t, L) {
  const links = t.nav
    .map((l) => `<li><a class="nav__link" href="${l.href}-${L.lang}">${l.label}</a></li>`)
    .join('\n        ');

  const mobileLinks = t.nav
    .map(
      (l, i) =>
        `<li style="--i:${i}"><a class="mmenu__link" href="${l.href}-${L.lang}"><span class="mmenu__index">0${i + 1}</span><span class="mmenu__label">${l.label}</span></a></li>`
    )
    .join('\n        ');

  return `<header class="header" data-header>
  <div class="header__inner">
    ${brand({ size: 38, href: '#top-' + L.lang })}
    <nav class="nav" aria-label="Primary">
      <ul class="nav__list">
        ${links}
      </ul>
    </nav>
    <div class="header__actions">
      <button class="lang" type="button" data-lang-switch lang="${L.lang === 'ar' ? 'en' : 'ar'}" aria-label="${t.ui.langSwitchAria}">${t.ui.langSwitch}</button>
      <a class="btn btn--primary btn--sm" href="#contact-${L.lang}">
        <span>${t.ui.startProject}</span>
        ${icon('arrowUpRight', 'btn__icon')}
      </a>
      <button class="burger" type="button" aria-expanded="false" aria-controls="mobile-menu-${L.lang}" data-burger>
        <span class="burger__label">${t.ui.menu}</span>
        <span class="burger__lines" aria-hidden="true"><i></i><i></i></span>
      </button>
    </div>
  </div>
</header>

<div class="mmenu" id="mobile-menu-${L.lang}" data-mmenu hidden>
  <div class="mmenu__inner">
    <p class="mmenu__eyebrow">${t.tagline} - Egypt</p>
    <nav aria-label="Mobile">
      <ul class="mmenu__list">
        ${mobileLinks}
      </ul>
    </nav>
    <div class="mmenu__foot">
      <a class="btn btn--primary" href="#contact-${L.lang}"><span>${t.ui.workTogether}</span>${icon('arrowUpRight', 'btn__icon')}</a>
      <p class="mmenu__tag">${t.tagline}</p>
    </div>
  </div>
</div>`;
}
