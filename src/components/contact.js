import { site } from '../content.js';
import { icon } from './icons.js';

export function contact(t, L) {
  const c = t.contactSection;
  const d = t.contactSection;

  const serviceOptions = [t.contactSection.fields.notSure, ...t.services.items.map((s) => s.title)]
    .map((label) => `<option value="${label}">${label}</option>`)
    .join('\n            ');

  const whatsapp = site.contact.whatsapp
    ? `<a class="contact__action" href="https://wa.me/${site.contact.whatsapp}" target="_blank" rel="noopener">
        <span class="contact__actionIcon">${icon('whatsapp')}</span>
        <span><span class="contact__actionLabel">${t.contactSection.aside.whatsapp}</span><span class="contact__actionValue">${site.contact.whatsappDisplay || t.contactSection.aside.whatsappOpen}</span></span>
        ${icon('arrowUpRight', 'contact__actionArrow')}
      </a>`
    : `<button class="contact__action" type="button" data-pending="whatsapp">
        <span class="contact__actionIcon">${icon('whatsapp')}</span>
        <span><span class="contact__actionLabel">${t.contactSection.aside.whatsapp}</span><span class="contact__actionValue">${t.contactSection.aside.whatsappMissing}</span></span>
        ${icon('arrowUpRight', 'contact__actionArrow')}
      </button>`;

  const email = site.contact.email
    ? `<a class="contact__action" href="mailto:${site.contact.email}">
        <span class="contact__actionIcon">${icon('mail')}</span>
        <span><span class="contact__actionLabel">${t.contactSection.aside.email}</span><span class="contact__actionValue">${site.contact.email}</span></span>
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

  return `<section class="section contact" id="contact-${L.lang}">
  <span class="contact__glow" aria-hidden="true"></span>
  <div class="container contact__grid">
    <div class="contact__formWrap">
      <p class="section-label" data-reveal>${c.label}</p>
      <h2 class="contact__title" data-reveal>${c.title}</h2>
      <p class="contact__support" data-reveal>${c.support}</p>

      <form class="form" data-form novalidate data-endpoint="${site.contact.formEndpoint}" data-msg-name="${t.form.nameRequired}" data-msg-email="${t.form.emailInvalid}" data-msg-check="${t.form.checkFields}" data-msg-notconnected="${t.form.notConnected}" data-msg-sending="${t.form.sending}" data-msg-sent="${t.form.sent}" data-msg-failed="${t.form.failed}" data-msg-whatsapp="${t.form.whatsappPending}">
        <div class="form__row">
          <div class="field">
            <label for="field-name-${L.lang}">${t.contactSection.fields.name}</label>
            <input id="field-name-${L.lang}" name="name" type="text" autocomplete="name" required>
            <span class="field__error" data-error-for="name-${L.lang}"></span>
          </div>
          <div class="field">
            <label for="field-email-${L.lang}">${t.contactSection.fields.email}</label>
            <input id="field-email-${L.lang}" name="email" type="email" autocomplete="email" required>
            <span class="field__error" data-error-for="email-${L.lang}"></span>
          </div>
        </div>
        <div class="form__row">
          <div class="field">
            <label for="field-phone-${L.lang}">${t.contactSection.fields.phone}</label>
            <input id="field-phone-${L.lang}" name="phone" type="tel" autocomplete="tel">
          </div>
          <div class="field">
            <label for="field-company-${L.lang}">${t.contactSection.fields.company}</label>
            <input id="field-company-${L.lang}" name="company" type="text" autocomplete="organization">
          </div>
        </div>
        <div class="field field--full">
          <label for="field-service-${L.lang}">${d.servicesLabel}</label>
          <select id="field-service-${L.lang}" name="service">
            ${serviceOptions}
          </select>
        </div>
        <div class="field field--full">
          <label for="field-brief-${L.lang}">${d.descriptionLabel}</label>
          <textarea id="field-brief-${L.lang}" name="brief" rows="4" placeholder="${d.descriptionPlaceholder}"></textarea>
        </div>
        <div class="form__foot">
          <button class="btn btn--primary" type="submit"><span>${d.submit}</span>${icon('arrowUpRight', 'btn__icon')}</button>
          <p class="form__status" role="status" aria-live="polite" data-form-status></p>
        </div>
      </form>
    </div>

    <aside class="contact__aside" data-reveal>
      <div class="contact__card">
        <p class="contact__cardLabel">${t.contactSection.aside.direct}</p>
        ${whatsapp}
        ${email}
        <a class="contact__action" href="${site.contact.social.facebook}" target="_blank" rel="noopener">
          <span class="contact__actionIcon">${icon('facebook')}</span>
          <span><span class="contact__actionLabel">Facebook</span><span class="contact__actionValue">winwinagency98</span></span>
          ${icon('arrowUpRight', 'contact__actionArrow')}
        </a>
        <div class="contact__meta">
          <p><span>${t.contactSection.aside.studio}</span>${t.contactSection.aside.country}</p>
          <p><span>${t.contactSection.aside.hours}</span>${t.contactSection.aside.hoursValue}</p>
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
