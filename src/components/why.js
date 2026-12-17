import { site } from '../content.js';
import { icon } from './icons.js';

export function why(t, L) {
  const items = t.why.items
    .map(
      (w, i) => `<li class="why__item" data-reveal>
        <span class="why__num" data-count="${i + 1}">0${i + 1}</span>
        <h3 class="why__title">${w.title}</h3>
        <p class="why__text">${w.text}</p>
        <span class="why__spark" aria-hidden="true">${icon('spark')}</span>
      </li>`
    )
    .join('\n      ');

  return `<section class="section why" id="why-${L.lang}">
  <span class="why__glow" aria-hidden="true"></span>
  <div class="container">
    <header class="section-head section-head--dark">
      <p class="section-label" data-reveal>${t.why.label}</p>
      <div class="section-head__row">
        <h2 class="section-title" data-reveal>${t.why.title[0]}<br>${t.why.title[1]}</h2>
      </div>
    </header>
    <ul class="why__grid">
      ${items}
    </ul>
  </div>
</section>`;
}
