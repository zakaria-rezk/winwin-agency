import { site } from '../content.js';
import { icon } from './icons.js';

export function work(t, L) {
  const filters = t.work.filters
    .map(
      (f, i) =>
        `<button class="filter${i === 0 ? ' is-active' : ''}" type="button" data-filter="${f.value}" aria-pressed="${i === 0}">${f.label}</button>`
    )
    .join('\n        ');

  const tiles = site.work.items
    .map((w) => {
      const base = `./assets/img/work/${w.image}`;
      const p = (t.work.projects && t.work.projects[w.image]) || {};
      const title = p.title || '';
      const kind = p.kind || '';
      const catLabel = ((t.work.filters.find((f) => f.value === w.category)) || {}).label || w.category;
      const gallery = [base + '.jpg'].concat((w.gallery || []).map((g) => `./assets/img/work/${g}.jpg`));
      return `<figure class="tile tile--${w.span}" data-category="${w.category}" data-reveal>
        <button class="tile__button" type="button" data-lightbox data-img="${base}.jpg" data-title="${title}" data-category-label="${catLabel}" data-gallery="${gallery.join('|')}">
          <span class="tile__media">
            <picture>
              <source srcset="${base}.webp" type="image/webp">
              <img src="${base}.jpg" alt="${title || t.ui.sampleAlt}" loading="lazy" decoding="async">
            </picture>
          </span>
          <span class="tile__overlay" aria-hidden="true"><span class="tile__open">${icon('arrowUpRight')}</span></span>
          ${title ? '' : `<span class="tile__flag">${t.work.flag}</span>`}
          <span class="tile__meta">
            <span class="tile__cat">${catLabel}</span>
            <span class="tile__kind">${title || kind}</span>
          </span>
        </button>
      </figure>`;
    })
    .join('\n      ');

  return `<section class="section work" id="work-${L.lang}">
  <div class="container">
    <header class="section-head">
      <p class="section-label" data-reveal>${t.work.label}</p>
      <div class="section-head__row">
        <h2 class="section-title" data-reveal>${t.work.title[0]}<br>${t.work.title[1]}</h2>
        <p class="section-intro" data-reveal>${t.work.intro}</p>
      </div>
    </header>
    <div class="filters" role="group" aria-label="${t.ui.filterAria}" data-reveal>
        ${filters}
    </div>
    <div class="work__grid" data-work-grid>
      ${tiles}
    </div>
    <p class="work__note" data-reveal>${icon('spark', 'work__noteIcon')} ${t.work.note}</p>
    <p class="work__credit" data-reveal><a href="${site.contact.social.behance}" target="_blank" rel="noopener">${t.work.credit} ${icon('arrowUpRight')}</a></p>
  </div>

  <dialog class="lightbox" data-lightbox-dialog aria-labelledby="lightbox-title-${L.lang}">
    <div class="lightbox__inner">
      <button class="lightbox__close" type="button" data-lightbox-close aria-label="${t.ui.closePreview}">${icon('close')}</button>
      <img class="lightbox__img" src="" alt="" data-lightbox-img>
      <div class="lightbox__thumbs" data-lightbox-thumbs></div>
      <div class="lightbox__meta">
        <p class="lightbox__flag">${t.work.flag}</p>
        <h3 class="lightbox__title" id="lightbox-title-${L.lang}" data-lightbox-title>${t.ui.lightboxTitle}</h3>
        <p class="lightbox__text">${t.ui.lightboxText}</p>
      </div>
    </div>
  </dialog>
</section>`;
}
