/** Inline SVG icons. Stroke-based, 24px grid, currentColor so they inherit text colour. */
const paths = {
  share:
    '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.6 15.4 6.4M8.6 13.4l6.8 4.2"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.6 8.4-2.2 5-5 2.2 2.2-5z"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4"/>',
  diamond: '<path d="M12 3.2 20 9l-8 11.8L4 9z"/><path d="M4 9h16M9.2 9 12 3.2 14.8 9 12 20.8z"/>',
  pen: '<path d="M4 20h4L20 8a2.8 2.8 0 0 0-4-4L4 16z"/><path d="M14.5 5.5 18.5 9.5"/>',
  camera:
    '<path d="M3.5 8.5h3l1.6-2.6h7.8L17.5 8.5h3v10h-17z"/><circle cx="12" cy="13.2" r="3.6"/>',
  arrow: '<path d="M4 12h15"/><path d="m13 6 6 6-6 6"/>',
  arrowUpRight: '<path d="M7 17 17 7"/><path d="M8.5 7H17v8.5"/>',
  check: '<path d="m4.5 12.5 5 5 10-11"/>',
  spark: '<path d="M12 3.5 13.8 9l5.5 1.8-5.5 1.8L12 18l-1.8-5.4L4.7 10.8 10.2 9z"/>',
  mail: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m4 7.5 8 5.5 8-5.5"/>',
  phone:
    '<path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 5 5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5z"/>',
  whatsapp:
    '<path d="M20 11.6a8 8 0 0 1-11.9 7L4 20l1.5-3.9A8 8 0 1 1 20 11.6z"/><path d="M9 8.8c0 3 2.4 5.4 5.4 5.4.6 0 1.2-.5 1.2-1.1l-1.9-.9-.9.9a5.2 5.2 0 0 1-2.1-2.1l.9-.9-.9-1.9c-.6 0-1.7.2-1.7 1.1z"/>',
  facebook:
    '<path d="M14.5 8.5h2.2V5.4h-2.6c-2.2 0-3.6 1.4-3.6 3.7v1.6H8.2v3.1h2.3V21h3.3v-7.2h2.3l.4-3.1h-2.7V9.4c0-.6.3-.9.7-.9z"/>',
  instagram:
    '<rect x="3.8" y="3.8" width="16.4" height="16.4" rx="5"/><circle cx="12" cy="12" r="3.6"/><circle cx="16.6" cy="7.4" r=".9" fill="currentColor" stroke="none"/>',
  linkedin:
    '<rect x="3.8" y="3.8" width="16.4" height="16.4" rx="3"/><path d="M7.6 10.2V17M7.6 7.3v.1M11.6 17v-4a2.4 2.4 0 0 1 4.8 0v4"/>',
  tiktok:
    '<path d="M14 4v9.2a3.2 3.2 0 1 1-3.2-3.2"/><path d="M14 4c.4 2.2 1.9 3.6 4 3.8"/>',
  behance:
    '<path d="M3.5 6.5h5a2.6 2.6 0 0 1 0 5.2h-5zM3.5 11.7h5.4a2.7 2.7 0 0 1 0 5.4H3.5z"/><path d="M14.5 13.4h6a3 3 0 1 0-6 0 3 3 0 0 0 5.6 1.5M15.4 7.4h4.4"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  menu: '<path d="M4 8h16M4 16h16"/>',
};

export function icon(name, className = '') {
  const d = paths[name];
  if (!d) return '';
  return `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;
}

/** The agency mark, lifted from the real logo file (assets/img/logo-mark.png). */
export function mark(size = 40, extraClass = '') {
  return `<img class="mark ${extraClass}" src="./assets/img/logo-mark.png" alt="" width="${size}" height="${size}" decoding="async">`;
}

/** Brand lockup: real mark + wordmark typeset to match the logo file. */
export function brand({ tagline = false, href = '#top', size = 40, className = '' } = {}) {
  return `<a class="brand ${className}" href="${href}" aria-label="Win Win Agency - home">
  ${mark(size, 'brand__mark')}
  <span class="brand__text">
    <span class="brand__name">win win <em>Agency</em></span>
    ${tagline ? '<span class="brand__tag">Together We Make It</span>' : ''}
  </span>
</a>`;
}
