# Win Win Agency - website

A static marketing site for Win Win Agency, built from the agency's brief and the
logo artwork. No framework, no runtime dependency except GSAP and Three.js, both
vendored locally.

```
npm install
npm run build      # renders index.html + copies assets into the site root
npm run serve      # http://localhost:4173
```

`npm run build` is the only build step: it renders the components in `src/` into
`index.html`, concatenates the stylesheets and copies fonts, images, GSAP and
Three.js into `assets/`. Everything it writes (`index.html`, `assets/`,
`robots.txt`, `sitemap.xml`) is generated - edit `src/`, not the output.

## Structure

```
src/
  content.js            single source of truth: every string, service, image path
                        and contact detail on the page
  layout.js             document shell, SEO meta, Open Graph, JSON-LD, load intro
  components/           one module per section, each returns an HTML string
    icons.js            inline SVG icon set + brand lockup
    nav.js  hero.js  about.js  services.js  work.js  why.js  process.js
    contact.js  footer.js
  styles/
    fonts.css           self-hosted @font-face declarations
    main.css            tokens, base, layout, components, responsive, motion hooks
  scripts/
    main.js             UI + GSAP/ScrollTrigger motion layer (no build step)
    hero3d.js           Three.js hero, imported lazily at runtime
  assets/
    img/                logo mark, favicon, optimised work + studio images (jpg + webp)
    fonts/              woff2 subsets
build.mjs               the build (zero dependencies)
serve.mjs               local static server
```

`src/content.js` is the only file you need for copy changes. Anything it leaves
empty is handled by the components: a missing phone number, email or WhatsApp
number is hidden rather than faked, and the testimonials section does not render
while the array is empty.

## Design system

- **Colour**: purple `#4A1968` and the tagline grey `#4A4A4A` are sampled from the
  logo file. `--lilac`, `--glow` and `--plum` are tints and shades of the same
  purple, so the palette stays monochrome on brand. No second accent colour.
- **Type**: Bricolage Grotesque (display), Manrope (body), Instrument Serif
  (the italic line in the hero). One fluid scale built on `clamp()`, defined once
  in `:root` (`--fs-display`, `--fs-h2`, `--fs-body`, `--fs-sm`). Body copy is
  capped at 40-46 characters per line by `.section-intro` and `.hero__support`.
- **Spacing**: 4/8pt rhythm. Section padding is `--section-y` (`clamp(72px, 9vw, 148px)`),
  the container is 1240px with a fluid gutter, and card padding scales inside the
  same clamp family.
- **Radius**: 14 / 22 / 32 / 44px, declared as `--r-sm` to `--r-xl`.

## Motion

GSAP + ScrollTrigger, loaded from `assets/vendor`. `main.js` defines one motion
token block (`M`) with the easings (`expo.out`, `power3.out`, `power2.inOut`) and
the three durations used across the page, so nothing animates on an ad-hoc value.

- load intro with the logo mark, then a masked line-by-line headline reveal
- `ScrollTrigger.batch` reveals for section content, once per element
- clip-path image reveals with a counter-scale on the image
- the process section pins and its four steps travel horizontally with scroll
  progress (desktop only; below 861px it is a plain grid)
- counters that run once when they enter the viewport
- the marquee takes its direction and speed from scroll velocity
- magnetic buttons, a cursor ring that grows over interactive elements, a nav that
  condenses on scroll and hides on scroll down, 3D tilt on service and portfolio
  cards

Every one of these is skipped when `prefers-reduced-motion: reduce` is set
(`main.js` returns before any animation is created, and the CSS media query kills
transitions). `?screenshot` renders the final state with no animation, which is
what the visual QA script uses.

### The 3D hero

`src/scripts/hero3d.js` extrudes the logo plaque, lights it, and maps the real
logo artwork onto the front face. It is only imported after first paint
(`requestIdleCallback`), only on desktop with a fine pointer, at least 4 cores and
no `saveData`, and it caps the pixel ratio at 1.75, pauses on
`visibilitychange` and when the canvas leaves the viewport. When any of that does
not apply - reduced motion, mobile, no WebGL, saveData - the static logo
composition stays in place, which is the fallback, not a broken state.

## Performance

- no render-blocking requests: fonts are preloaded, CSS is a single 35 KB file
- images: WebP with a JPEG fallback through `<picture>`, cropped to the ratio each
  slot renders at, `loading="lazy"` below the fold, width/height or `aspect-ratio`
  on every image so nothing shifts
- GSAP (72 KB) and ScrollTrigger (43 KB) are deferred; Three.js (340 KB + core)
  is only fetched on desktop after first paint
- animation only touches transform, opacity and clip-path

## Accessibility

Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1`, a skip
link, visible `:focus-visible` rings, keyboard-operable nav and mobile menu (Escape
closes it), `aria-expanded`/`aria-controls` on the accordion, filters and menu,
`aria-pressed` on the filters, a native `<dialog>` for the portfolio lightbox, a
`role="status"` live region for form feedback, and alt text on every content image
(decorative art is `aria-hidden`). Text on purple uses white or `--glow` at
sufficient contrast for AA.

## What is still a placeholder

Nothing on this site is invented. These items are waiting on the agency:

1. **Portfolio work** - every tile is a licensed stock visual, labelled
   "Placeholder" in the tile and again in the lightbox. Replace `work.items` in
   `src/content.js` with the real files and drop the `tile__flag` markup in
   `src/components/work.js`.
2. **Testimonials** - `testimonials: []`. The section is not rendered at all. Add
   real quotes and it appears (component is in `src/components/`).
3. **Contact details** - email, phone and WhatsApp are empty, so the WhatsApp
   button reads "Number not connected yet" and the email row is hidden. The form
   has no endpoint, so it says plainly that nothing was sent. Fill
   `contact.email`, `contact.phone`, `contact.whatsapp` (digits only, e.g.
   `201234567890`) and `contact.formEndpoint` (Formspree, Basin, or your own API).
4. **Services** - the six services come from the agency's own brief. Confirm the
   wording matches what they sell.
5. **Social links** - only the Facebook page is known. Instagram, LinkedIn, TikTok
   and Behance render as soon as they are filled in `contact.social`.

## Images and fonts

- Photos: [Pexels](https://www.pexels.com/license/) (free for commercial use, no
  attribution required). Photo IDs, in `src/assets/img/work/`:
  7480529, 7598007, 33839920, 7130552, 30889270, 4466420, 38058993, 3109807,
  30008706. Re-download with `node tools/fetch-images.mjs`.
- Fonts: Bricolage Grotesque, Manrope and Instrument Serif, all SIL Open Font
  License, self-hosted as woff2 latin subsets (`node tools/fetch-fonts.mjs`).
- Logo: supplied by the agency. `logo-mark.png` is cropped from the supplied file
  with the white background removed; `logo-lockup.png` is the full lockup.

## Deploy

The site is static, so anything that serves files works. GitHub Pages:

```
git init
git add .
git commit -m "Win Win Agency website"
git branch -M main
git remote add origin https://github.com/<your-username>/winwin-agency.git
git push -u origin main
```

Then in the repository: Settings -> Pages -> Source "Deploy from a branch" ->
`main` / `/ (root)`. All asset paths are relative, so the site works from
`https://<user>.github.io/winwin-agency/` without changes.

Set `site.baseUrl` in `src/content.js` once the final URL is known, then rebuild:
that adds the canonical link and `sitemap.xml`.

Vercel: import the repository, framework preset "Other", build command
`npm run build`, output directory `.`.
