import { site } from '../content.js';
import { icon } from './icons.js';

export function work() {
  const filters = site.work.filters
    .map(
      (f, i) =>
        `<button class="filter${i === 0 ? ' is-active' : ''}" type="button" data-filter="${f.value}" aria-pressed="${i === 0}">${f.label}</button>`
    )
    .join('\n        ');

  const tiles = site.work.items
    .map((w) => {
      const base = `./assets/img/work/${w.image}`;
      return `<figure class="tile tile--${w.span}" data-category="${w.category}" data-reveal>
        <button class="tile__button" type="button" data-lightbox data-img="${base}.jpg" data-category-label="${w.categoryLabel}" data-kind="${w.kind}">
          <span class="tile__media">
            <picture>
              <source srcset="${base}.webp" type="image/webp">
              <img src="${base}.jpg" alt="Sample placeholder visual: ${w.kind.toLowerCase()}" loading="lazy" decoding="async">
            </picture>
          </span>
          <span class="tile__overlay" aria-hidden="true"><span class="tile__open">${icon('arrowUpRight')}</span></span>
          <span class="tile__flag">Placeholder</span>
          <span class="tile__meta">
            <span class="tile__cat">${w.categoryLabel}</span>
            <span class="tile__kind">${w.kind}</span>
          </span>
        </button>
      </figure>`;
    })
    .join('\n      ');

  return `<section class="section work" id="work">
  <div class="container">
    <header class="section-head">
      <p class="section-label" data-reveal>${site.work.label}</p>
      <div class="section-head__row">
        <h2 class="section-title" data-reveal>${site.work.title[0]}<br>${site.work.title[1]}</h2>
        <p class="section-intro" data-reveal>${site.work.intro}</p>
      </div>
    </header>
    <div class="filters" role="group" aria-label="Filter work by category" data-reveal>
        ${filters}
    </div>
    <div class="work__grid" data-work-grid>
      ${tiles}
    </div>
    <p class="work__note" data-reveal>${icon('spark', 'work__noteIcon')} Every tile is a sample visual, clearly marked as a placeholder. Real campaign work replaces them as soon as the agency supplies the files.</p>
  </div>

  <dialog class="lightbox" data-lightbox-dialog aria-labelledby="lightbox-title">
    <div class="lightbox__inner">
      <button class="lightbox__close" type="button" data-lightbox-close aria-label="Close preview">${icon('close')}</button>
      <img class="lightbox__img" src="" alt="" data-lightbox-img>
      <div class="lightbox__meta">
        <p class="lightbox__flag">Placeholder</p>
        <h3 class="lightbox__title" id="lightbox-title" data-lightbox-title>Sample visual</h3>
        <p class="lightbox__text">This is a licensed stock visual standing in for the agency's real work. Nothing here is presented as a client project.</p>
      </div>
    </div>
  </dialog>
</section>`;
}
