# Pawki Technologies — landing page

The selected Precision design: a responsive, bilingual landing page in plain HTML, CSS, and JavaScript. No application dependencies or build step. Google Fonts enhances the typography when online; system fonts provide a fallback.

## Local preview

Run `npm run dev`, then visit:

- English: http://127.0.0.1:4173/?lang=en
- Spanish: http://127.0.0.1:4173/?lang=es

Use EN / ES to change language. Language is represented in the URL and the preference is saved locally. The root URL uses the saved preference or the browser language. Old concept URLs open Precision and remove the obsolete concept parameter.

Use the theme control in the header to choose Light, Dark, or System (Claro, Oscuro, or Sistema in Spanish). System is the default and follows device appearance changes. Manual choices are saved locally and applied before the page paints. If browser storage is blocked, theme changes still work for the current visit.

## Editing

- `dist/app.js`: English and Spanish copy, layout, interactions, and contact configuration.
- `dist/styles.css`: Precision styling and responsive layouts.
- `dist/theme.js`: early theme selection, saved preference, and device appearance changes.
- `dist/index.html`: page metadata and favicon.

The contact address is intentionally unset until confirmed. Contact buttons show an honest pending-contact message; set `contactEmail` in `dist/app.js` to enable the email links. There is no form submission or backend.

The original three-concept source snapshot is preserved in `archive/landing-concepts/` for reference and is not served by the preview server. No publishing, Git commits, or pushes are performed.

## Interactive demos

Open **Demos** from the main navigation, or visit [the gallery](http://127.0.0.1:4173/demos/index.html?lang=en).

| Demo | Try it | Implementation |
| --- | --- | --- |
| [Desktop inventory](http://127.0.0.1:4173/demos/inventory/index.html?lang=en) | Search/filter 12 fictional products, add or edit products, receive/remove stock, and inspect activity. | `dist/demos/inventory/` |
| [Delivery tracking](http://127.0.0.1:4173/demos/delivery/index.html?lang=en) | Start a 40-second courier journey, pause/resume/restart, inspect map pins, and view parcel details. | `dist/demos/delivery/` |
| [Mobile inventory](http://127.0.0.1:4173/demos/mobile-inventory/index.html?lang=en) | Browse eight sample products, receive/remove stock, and review activity inside a phone frame. | `dist/demos/mobile-inventory/` |

All demos support English/Spanish and Light/Dark/System. Change `lang=en` to `lang=es` for direct Spanish links. The two phone experiences are responsive HTML interfaces inside mock devices.

### Local data and assets

Demo pages use system fonts, local JavaScript/CSS, and inline SVG illustrations. They do not use remote map tiles, geolocation, analytics, APIs, or external services. A Content Security Policy blocks external resources and network connections from the demos. All people, products, addresses, routes, and amounts are fictional.

The desktop and mobile inventory save independently in this browser under `pawki-demo-desktop-v1` and `pawki-demo-mobile-v1`. **Reset demo** restores only that demo's sample inventory after confirmation. Blocked or full browser storage falls back to in-memory use with a visible notice; corrupt saved data recovers to the sample inventory. Language/theme preferences are retained when resetting a demo.

Delivery starts fresh on reload and pauses when the page is hidden. Resume it explicitly when returning. Reduced-motion preferences use discrete courier movement.

The preview server must remain running to load or reload pages. These demos do not install a service worker or promise offline page loading; once loaded, their interactions require no service calls.

### Structure and validation

- `dist/demos/shared/`: shared bilingual shell, phone frame, styles, and inventory validation/persistence.
- `dist/demos/index.html`, `gallery.js`, `gallery.css`: gallery and links.
- `docs/superpowers/specs/2026-10-04-browser-demos-design.md`: approved scope.
- `docs/superpowers/plans/2026-10-04-browser-demos.md`: implementation checklist and interfaces.

The shared foundation/gallery and the three demo directories provide separate boundaries for future PRs. This implementation stays local; no commits or pushes have been made.

Run `npm run check` for every served JavaScript module's syntax, and `npm test` for inventory rules, persistence/recovery/isolation, delivery timing, theme preferences, and local demo assets. Browser verification also covers form interactions, reloads, languages/themes, and narrow layouts.
