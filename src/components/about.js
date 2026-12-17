import { site } from '../content.js';
import { icon } from './icons.js';

export function about(t, L) {
  const approach = t.about.approach
    .map(
      (a, i) => `<li class="approach__item" data-reveal>
        <span class="approach__index">0${i + 1}</span>
        <div>
          <h3 class="approach__title">${a.title}</h3>
          <p class="approach__text">${a.text}</p>
        </div>
      </li>`
    )
    .join('\n      ');

  return `<section class="section about" id="about-${L.lang}">
  <div class="container about__grid">
    <div class="about__aside">
      <p class="section-label" data-reveal>${t.about.label}</p>
      <h2 class="section-title" data-reveal>${t.about.title[0]}<br>${t.about.title[1]}</h2>
      <figure class="about__figure" data-reveal>
        <picture>
          <source srcset="./assets/img/work/studio.webp" type="image/webp">
          <img src="./assets/img/work/studio.jpg" alt="${t.about.imageAlt}" width="1200" height="900" loading="lazy" decoding="async">
        </picture>
        <figcaption>${t.about.imageCaption}</figcaption>
      </figure>
    </div>
    <div class="about__main">
      <p class="about__lead" data-reveal>${t.about.lead}</p>
      <div class="about__body">
        ${t.about.body.map((p) => `<p data-reveal>${p}</p>`).join('\n        ')}
      </div>
      <ul class="approach">
      ${approach}
      </ul>
      <a class="link-arrow" href="#services-${L.lang}" data-reveal><span>${t.about.link}</span>${icon('arrow', 'link-arrow__icon')}</a>
    </div>
  </div>
</section>`;
}
