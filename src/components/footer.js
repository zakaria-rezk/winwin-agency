import { site } from '../content.js';
import { brand, icon } from './icons.js';

export function footer() {
  const year = new Date().getFullYear();
  const navLinks = site.nav
    .map((l) => `<li><a href="${l.href}">${l.label}</a></li>`)
    .join('\n          ');
  const serviceLinks = site.services.items
    .map((s) => `<li><a href="#services">${s.title}</a></li>`)
    .join('\n          ');
  const socials = Object.entries(site.contact.social)
    .filter(([, url]) => Boolean(url))
    .map(([name, url]) => `<a class="social social--footer" href="${url}" target="_blank" rel="noopener" aria-label="${name}">${icon(name)}</a>`)
    .join('\n        ');

  const contactBits = [
    site.contact.email ? `<li><a href="mailto:${site.contact.email}">${site.contact.email}</a></li>` : '',
    site.contact.phone ? `<li><a href="tel:${site.contact.phone}">${site.contact.phone}</a></li>` : '',
    '<li>Egypt</li>',
  ]
    .filter(Boolean)
    .join('\n          ');

  return `<footer class="footer">
  <div class="container footer__inner">
    <div class="footer__brand">
      ${brand({ tagline: true, size: 48 })}
      <p class="footer__desc">${site.footer.description}</p>
      <div class="socials">
        ${socials}
      </div>
    </div>
    <nav class="footer__col" aria-label="Footer">
      <h2 class="footer__head">Explore</h2>
      <ul>
          ${navLinks}
      </ul>
    </nav>
    <div class="footer__col">
      <h2 class="footer__head">Services</h2>
      <ul>
          ${serviceLinks}
      </ul>
    </div>
    <div class="footer__col">
      <h2 class="footer__head">Contact</h2>
      <ul>
          ${contactBits}
      </ul>
    </div>
  </div>
  <div class="container footer__bar">
    <p>&copy; ${year} ${site.name}. ${site.footer.legal}</p>
    <p class="footer__tag">Together We Make It</p>
    <a class="footer__top" href="#top">Back to top ${icon('arrowUpRight')}</a>
  </div>
</footer>`;
}
