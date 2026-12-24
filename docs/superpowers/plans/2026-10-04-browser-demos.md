# Browser Demos Implementation Plan

> **For agentic workers:** Use the subagent-driven-development workflow. The user has approved the design and explicitly authorized implementation with delegated routine choices. Keep work in the current uncommitted checkout. Do not commit, push, create PRs, or publish.

**Goal:** Deliver three usable fictional browser demos reachable from Pawki's Demos navigation.

**Architecture:** Separate static HTML entry points and ES modules, shared local shell and inventory rules, and isolated state per inventory demo. All demo assets are served from the repository. Root owns integration and browser QA; three workers own disjoint demo directories.

**Tech Stack:** HTML, CSS, JavaScript, SVG, localStorage, Node built-in tests.

**Spec:** `docs/superpowers/specs/2026-10-04-browser-demos-design.md`

## Global Constraints

- No external requests, runtime packages, APIs, real data, or native app content in demos.
- Preserve English/Spanish and Light/Dark/System preferences.
- Desktop and mobile inventories persist independently; map simulation starts fresh.
- Phone frames remain usable at 320px, with readable controls and scrollable contents.
- No source-control mutations or deployment; all work stays in this checkout.

## Shared Interfaces

`shared/ui.js` exports:

- `getLang()` returns `en` or `es`; `t(en, es)` returns current-language text.
- `escapeHtml(value)` escapes text for template markup.
- `icon(name)` returns a trusted inline SVG. Names: box, search, plus, minus, arrow, back, grid, list, activity, truck, pin, play, pause, refresh, check, edit, close, sun, moon, monitor, chevron, filter.
- `initShell({title:{en,es}, subtitle:{en,es}, onLanguageChange, onReset?})` fills `#demo-shell`, binds theme/language controls and a confirmed reset action. Each page has a separate `#demo-app` which the shell never replaces.
- `link(path)` appends the current language; `money(value)` formats a USD sample amount in the selected language; `number(value)` formats a number.
- `phoneFrame(content, bottomNav)` returns a `.phone-frame` with `.phone-status`, `.phone-content`, and `.phone-nav`. Mobile demos use it around their own app content.

All HTML pages include `/theme.js` before `/demos/shared/common.css`, plus their own local stylesheet and module. Each has theme-color metadata, `#demo-shell`, `#demo-app`, and `#demo-announcement` with `aria-live="polite"`.

`shared/inventory.js` exports:

- `createInventoryStore(key, seeds, storage?)` returns `{getState, status, subscribe, addProduct, editProduct, adjustStock, reset}`.
- Product shape: `{id, nameEn, nameEs, sku, category, quantity, threshold, price}`. Categories: `tech`, `office`, `home`, `accessories`.
- Activity shape: `{id, itemId, nameEn, nameEs, sku, delta, reason, at}`.
- `getState()` returns a copy of `{version:1, items, activity}`; `status()` is `saved`, `memory`, or `recovered`.
- `subscribe(fn)` returns unsubscribe; mutations notify after updating/persisting. APIs return `{ok:true,id?}` or `{ok:false,error}`.
- `addProduct(input)` accepts all product fields except id; `editProduct(id,input)` edits fields except quantity/id; `adjustStock(id,delta,reason)` requires a nonzero integer delta, nonempty reason, and resulting stock between 0 and 999999.
- Error codes: `required`, `sku`, `category`, `quantity`, `price`, `duplicate`, `missing`, `insufficient`, `reason`.
- `stockStatus(item)` returns `out`, `low`, or `healthy`; `summarize(items)` returns `{products, units, low, value}` (low includes zero stock).
- Each UI localizes these codes and category/status labels. Store keys are `pawki-demo-desktop-v1` and `pawki-demo-mobile-v1`.

## Review Focus

- Blank/nonfinite/fractional numeric input must not create invalid stock; shared tests plus browser forms.
- Corrupt or unavailable storage must not break the app; shared recovery tests.
- User-entered names/reasons must remain text; escape at render boundaries and browser verification.
- Language/theme changes must retain current app state and screen; browser navigation checks.
- Map pause/restart/hidden-tab behavior must avoid duplicate loops and elapsed-time jumps; delivery tests and browser lifecycle checks.

## Task 1 Shared foundation and gallery

Files: `dist/demos/shared/{ui.js,common.css,inventory.js}`, `dist/demos/{index.html,gallery.js,gallery.css}`, `tests/inventory.test.mjs`, `scripts/check.mjs`, existing landing navigation and README.

- [x] Write behavioral tests for invalid/duplicate products, stock bounds, summaries, persistence isolation, recovery, and reset.
- [x] Implement shared store and shell using the interfaces above.
- [x] Build gallery with three app previews and direct entry links; make Demos visible on the landing page at phone widths.
- [x] Expand syntax checks to every served JavaScript module; retain existing theme tests.
- [x] Verify local-only resources and navigation.

## Task 2 Desktop inventory

Files: `dist/demos/inventory/{index.html,app.js,styles.css,fixtures.js}`.

- [x] Build a polished warehouse workspace with 12 fictional products, derived summary cards, search, category/status filtering, product add/edit, receive/remove dialogs, and recent activity.
- [x] Use the shared inventory store, its isolated key, validation messages, storage notices, and reset confirmation via shell.
- [x] Preserve filters/current view on language change. Keep forms usable at narrow widths.
- [x] Verify workflows and fix review findings.

## Task 3 Delivery tracking

Files: `dist/demos/delivery/{index.html,app.js,styles.css,simulation.js}`, `tests/delivery.test.mjs`.

- [x] Write pure simulation tests for progress, pause/resume, completion, and restart.
- [x] Build a phone tracking interface with a local fictional vector map, fixed route, courier/destination pins, parcel details, milestones, ETA, and start/pause/resume/restart.
- [x] Use elapsed time, pause while hidden, cancel frames on teardown, and discrete updates for reduced motion.
- [x] Verify phone scrolling, interaction, local-only assets, and review findings.

## Task 4 Mobile inventory

Files: `dist/demos/mobile-inventory/{index.html,app.js,styles.css,fixtures.js}`.

- [x] Build a phone stockroom app with eight independent products, Overview/Items/Activity bottom navigation, search/status filters, product details, and receive/remove actions.
- [x] Use shared stock rules, its isolated storage key, local feedback, and confirmed reset.
- [x] Preserve the current screen and data across locale/theme changes; keep touch targets usable.
- [x] Verify adjustment/activity/reset workflows and review findings.

## Task 5 Integration and delivery

- [x] Run `npm test` and `npm run check` and inspect failures.
- [x] Review all demo implementations against the spec and resolve actionable findings.
- [x] Browser-check gallery links, direct reloads, demo controls, storage isolation, theme/language, mobile frames, and no external demo resources.
- [x] Save representative screenshots, keep preview available, and report local URLs and material limitations.

## Verification record

- `npm test`: 30 tests passed (inventory rules/storage, delivery simulation, appearance, and local resource graph/CSP).
- `npm run check`: 13 JavaScript files passed syntax validation.
- Browser: product add/edit, stock receipts/removals, activity, reload persistence, insufficient-stock errors, independent samples, reset, EN/ES draft preservation, and Light/Dark controls.
- Browser: delivery start/pause/resume/restart, map pins, parcel details, and arrival at 100%.
- Responsive review: 320px/375px phones and 1440px desktop, large stock values, contained table scrolling, and keyboard navigation focus.
- Fixed during review: table overflow from an absolute accessibility label, desktop navigation focus loss, delivery control/status attribute collision, and a missing favicon.
- Sample data restored after QA. Preview remains at `http://127.0.0.1:4173/demos/index.html?lang=en`. No commits, pushes, PRs, or deployment.
