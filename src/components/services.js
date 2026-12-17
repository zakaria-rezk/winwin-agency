import { site } from '../content.js';
import { icon } from './icons.js';

export function services(t, L) {
  const cards = t.services.items
    .map((s, i) => {
      const id = `service-detail-${s.id}`;
      return `<article class="service" data-reveal>
        <div class="service__top">
          <span class="service__index">0${i + 1}</span>
          <span class="service__icon">${icon(s.icon)}</span>
        </div>
        <h3 class="service__title">${s.title}</h3>
        <p class="service__text">${s.text}</p>
        <button class="service__more" type="button" aria-expanded="false" aria-controls="${id}" data-accordion>
          <span class="service__moreLabel">${t.ui.learnMore}</span>
          ${icon('arrow', 'service__moreIcon')}
        </button>
        <div class="service__detail" id="${id}" hidden>
          <ul class="service__list">
            ${s.detail.map((d) => `<li>${icon('check', 'service__check')}<span>${d}</span></li>`).join('\n            ')}
          </ul>
        </div>
      </article>`;
    })
    .join('\n      ');

  return `<section class="section services" id="services-${L.lang}">
  <div class="container">
    <header class="section-head">
      <p class="section-label" data-reveal>${t.services.label}</p>
      <div class="section-head__row">
        <h2 class="section-title" data-reveal>${t.services.title[0]}<br>${t.services.title[1]}</h2>
        <p class="section-intro" data-reveal>${t.services.intro}</p>
      </div>
    </header>
    <div class="services__grid">
      ${cards}
    </div>
  </div>
</section>`;
}
