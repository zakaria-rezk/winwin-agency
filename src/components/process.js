import { site } from '../content.js';

export function process() {
  const steps = site.process.steps
    .map(
      (s, i) => `<article class="step" data-step>
        <div class="step__head">
          <span class="step__num" data-count="${i + 1}">0${i + 1}</span>
          <span class="step__line" aria-hidden="true"></span>
        </div>
        <h3 class="step__title">${s.title}</h3>
        <p class="step__text">${s.text}</p>
      </article>`
    )
    .join('\n        ');

  return `<section class="section process" id="process">
  <div class="process__pin" data-process-pin>
    <div class="container process__inner">
      <header class="process__head">
        <p class="section-label" data-reveal>${site.process.label}</p>
        <h2 class="section-title" data-reveal>${site.process.title[0]}<br>${site.process.title[1]}</h2>
        <p class="process__hint" data-reveal>Scroll to follow the four steps ${'&rarr;'}</p>
      </header>
      <div class="process__track" data-process-track>
        ${steps}
      </div>
    </div>
  </div>
</section>`;
}
