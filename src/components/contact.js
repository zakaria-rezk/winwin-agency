import { site } from '../content.js';
import { icon } from './icons.js';

export function contact() {
  const c = site.contactSection;
  const d = site.contactSection;

  const serviceOptions = ['Not sure yet', ...site.services.items.map((s) => s.title)]
    .map((label) => `<option value="${label}">${label}</option>`)
    .join('\n            ');

  const whatsapp = site.contact.whatsapp
    ? `<a class="contact__action" href="https://wa.me/${site.contact.whatsapp}" target="_blank" rel="noopener">
        <span class="contact__actionIcon">${icon('whatsapp')}</span>
        <span><span class="contact__actionLabel">WhatsApp</span><span class="contact__actionValue">Message the agency</span></span>
        ${icon('arrowUpRight', 'contact__actionArrow')}
      </a>`
    : `<button class="contact__action" type="button" data-pending="whatsapp">
        <span class="contact__actionIcon">${icon('whatsapp')}</span>
        <span><span class="contact__actionLabel">WhatsApp</span><span class="contact__actionValue">Number not connected yet</span></span>
        ${icon('arrowUpRight', 'contact__actionArrow')}
      </button>`;

  const email = site.contact.email
    ? `<a class="contact__action" href="mailto:${site.contact.email}">
        <span class="contact__actionIcon">${icon('mail')}</span>
        <span><span class="contact__actionLabel">Email</span><span class="contact__actionValue">${site.contact.email}</span></span>
        ${icon('arrowUpRight', 'contact__actionArrow')}
      </a>`
    : '';

  const socials = Object.entries(site.contact.social)
    .filter(([, url]) => Boolean(url))
    .map(
      ([name, url]) =>
        `<a class="social" href="${url}" target="_blank" rel="noopener" aria-label="${name}">${icon(name)}</a>`
    )
    .join('\n        ');

  const pending = !site.contact.whatsapp || !site.contact.email;

  return `<section class="section contact" id="contact">
  <span class="contact__glow" aria-hidden="true"></span>
  <div class="container contact__grid">
    <div class="contact__formWrap">
      <p class="section-label" data-reveal>${c.label}</p>
      <h2 class="contact__title" data-reveal>${c.title}</h2>
      <p class="contact__support" data-reveal>${c.support}</p>

      <form class="form" data-form novalidate data-endpoint="${site.contact.formEndpoint}">
        <div class="form__row">
          <div class="field">
            <label for="field-name">Name</label>
            <input id="field-name" name="name" type="text" autocomplete="name" required>
            <span class="field__error" data-error-for="name"></span>
          </div>
          <div class="field">
            <label for="field-email">Email</label>
            <input id="field-email" name="email" type="email" autocomplete="email" required>
            <span class="field__error" data-error-for="email"></span>
          </div>
        </div>
        <div class="form__row">
          <div class="field">
            <label for="field-phone">Phone number</label>
            <input id="field-phone" name="phone" type="tel" autocomplete="tel">
          </div>
          <div class="field">
            <label for="field-company">Company name</label>
            <input id="field-company" name="company" type="text" autocomplete="organization">
          </div>
        </div>
        <div class="field field--full">
          <label for="field-service">${d.servicesLabel}</label>
          <select id="field-service" name="service">
            ${serviceOptions}
          </select>
        </div>
        <div class="field field--full">
          <label for="field-brief">${d.descriptionLabel}</label>
          <textarea id="field-brief" name="brief" rows="4" placeholder="${d.descriptionPlaceholder}"></textarea>
        </div>
        <div class="form__foot">
          <button class="btn btn--primary" type="submit"><span>${d.submit}</span>${icon('arrowUpRight', 'btn__icon')}</button>
          <p class="form__status" role="status" aria-live="polite" data-form-status></p>
        </div>
      </form>
    </div>

    <aside class="contact__aside" data-reveal>
      <div class="contact__card">
        <p class="contact__cardLabel">Direct</p>
        ${whatsapp}
        ${email}
        <a class="contact__action" href="${site.contact.social.facebook}" target="_blank" rel="noopener">
          <span class="contact__actionIcon">${icon('facebook')}</span>
          <span><span class="contact__actionLabel">Facebook</span><span class="contact__actionValue">winwinagency98</span></span>
          ${icon('arrowUpRight', 'contact__actionArrow')}
        </a>
        <div class="contact__meta">
          <p><span>Studio</span>Egypt</p>
          <p><span>Working hours</span>Sunday - Thursday</p>
        </div>
        <div class="socials">
        ${socials}
        </div>
        ${pending ? `<p class="contact__pending">${c.pendingNote}</p>` : ''}
      </div>
    </aside>
  </div>
</section>`;
}
