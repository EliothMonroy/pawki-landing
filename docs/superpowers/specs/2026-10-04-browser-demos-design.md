# Pawki browser demos design

## Purpose

Show prospective Pawki customers three interactive examples of software the agency can build. Visitors can try meaningful workflows immediately, using fictional data entirely within their browser.

The approved Precision landing page remains the main website. A visible Demos link opens a gallery of three experiences. The two mobile examples are ordinary web interfaces inside responsive phone frames, not native applications.

## Confirmed requirements

- Desktop inventory management, a mobile delivery tracking demo, and mobile inventory management.
- No external APIs, map services, authentication, remote assets, or runtime package dependencies in the demos.
- The map shows a simulated courier moving along a fictional delivery route.
- Desktop and mobile inventory have independent fictional datasets and separate browser storage.
- Preserve English and Spanish, Light and Dark modes, and the option to follow the device theme.
- Keep all changes local. Do not create commits, push, publish, or open pull requests in this work.

## Navigation and presentation

Add a Demos gallery at `/demos/index.html` with one card per experience, a short description, and an Open demo action. Each demo has its own link, so a visitor can return to or share a particular example.

The main website exposes Demos on desktop and phone layouts. Demo pages include a link back to the gallery and Pawki, language and theme controls, and a clear notice that the data and actions are simulated. Avoid instructional clutter inside the mock app itself.

Desktop inventory uses a full-width workspace. The two mobile demos use a centered phone frame with a status bar, app header, scrollable app content, and bottom navigation. On small browser screens the frame fits the available width and height without horizontal scrolling or shrinking the app text below readable sizes. Use HTML controls rather than screenshots or iframes.

Use Precision's visual language for the gallery and outer demo shell. Give the inventory workspace and delivery interface appropriate app layouts while retaining a consistent Pawki identity.

## Desktop inventory

Use a fictional small retail warehouse with around 12 sample products, categories, SKUs, quantities, reorder thresholds, and unit prices.

Visitors can:

- See summary counts and total inventory value derived from current sample data.
- Search products and filter by category or stock status.
- Add a sample product and edit its name, SKU, category, price, and reorder threshold.
- Receive or remove stock, with a quantity and a short reason.
- See low-stock and out-of-stock states and a local stock activity log.
- Reset this demo to its original sample dataset.

Validate required fields, unique SKUs, finite nonnegative prices, and whole-number stock quantities. Prevent an adjustment from reducing stock below zero. Show useful empty results and validation messages. Treat user-entered text as text, never executable markup.

## Mobile delivery tracking

Show one fictional delivery in progress on a bundled vector map. The map contains a warehouse, local streets, a destination, a fixed route, and a courier marker. It represents an invented place and does not request the visitor's location.

Visitors can:

- Open the sample delivery and view its parcel details and destination.
- Start, pause, resume, or restart the simulated journey.
- Watch the courier move along the route as progress and the estimated arrival change.
- Inspect pickup, in-transit, and delivered milestones.
- Select the courier or destination pin to reveal its details.
- Reset the simulation.

The simulation runs only while its page is active and uses elapsed time rather than assuming a frame rate. Completion stops the simulation and updates its status. Reset or page teardown cancels active timers/animation frames. Honor reduced-motion preferences with discrete progress updates instead of smooth movement.

Everything is generated from local fixture data and deterministic route points. There is no live tracking, route calculation service, map SDK, GPS request, or real customer information. The simulation starts fresh when the page is reloaded; theme and language preferences remain saved.

## Mobile inventory

Use a separate fictional stockroom dataset of around eight products. The experience emphasizes quick tasks suited to a small screen, rather than reproducing the desktop table.

Visitors can:

- View a compact overview with low-stock items.
- Search and filter a touch-friendly item list.
- Open an item to view SKU, category, quantity, and stock status.
- Receive or remove stock using large quantity controls and the same stock validation rules as the desktop demo.
- View the mobile demo's own activity history.
- Reset only the mobile demo's dataset.

Bottom navigation links Overview, Items, and Activity. Resetting or modifying this demo never changes desktop inventory.

## Local data and dependencies

Keep the existing plain HTML, CSS, and JavaScript stack. No framework, package installation, backend, account setup, or build pipeline is needed.

Load fixture data directly from local JavaScript modules. Use separate versioned localStorage keys for the inventory apps. Validate saved data when loading. If storage is unavailable or full, continue with in-memory state and tell the visitor that changes will last only for the current visit. If saved data is invalid, recover to the sample dataset with an explanatory message.

Reset asks for confirmation before replacing the selected demo's local changes. Inventory preferences and data survive page reloads when storage is available. Nothing is sent outside the browser.

Use system fonts in the demo section and local SVG/CSS assets. Demo pages must not import the landing page stylesheet's Google Fonts request. This scope does not change the approved landing page typography.

Here, local-first means the applications use local data and work without contacting external services. They are served by the existing local static server. Installing a PWA or reopening an uncached hosted page without any connection is outside this initial demo scope.

## File boundaries

Keep each demo in its own directory under `dist/demos/`, with a dedicated HTML entry point, CSS, and JavaScript module.

- `dist/demos/index.html`: gallery entry point.
- `dist/demos/shared/`: demo shell, local styles, locale utilities, storage helpers, phone frame, and reusable inventory rules.
- `dist/demos/inventory/`: desktop inventory UI and its fixtures.
- `dist/demos/delivery/`: phone delivery UI, vector map, and simulation.
- `dist/demos/mobile-inventory/`: phone inventory UI and its independent fixtures.
- Existing `/theme.js`: shared appearance preference across the website and demo pages.
- Existing `pawki-language` preference: shared language selection with explicit `?lang=en` or `?lang=es` links.

Use explicit `/index.html` links so the current static server can serve every route without requiring a routing framework. Keep all entry points functional when opened directly or refreshed. Preserve language when navigating between pages; changing language must retain the active demo's current data and screen.

## Validation

- Unit checks for stock adjustments, numeric and SKU validation, summaries, independent storage, invalid-data recovery, and reset behavior.
- Delivery simulation checks for start, pause/resume, completion, and restart.
- Browser checks for the main-site Demos link, all gallery links, primary workflows, direct URL reloads, and return navigation.
- Check desktop and narrow mobile widths, both languages, both themes, phone scrolling, keyboard controls, focus, validation messages, and reduced motion.
- Confirm every demo request is local and that no external font, tile, image, analytics, or API request is made.
- Run the existing theme tests and extend syntax validation to cover every new JavaScript module.

## Future review boundaries

Keep changes separable for later pull requests:

1. Demo gallery, shared shell, main-site navigation, and reusable local inventory utilities.
2. Desktop inventory demo.
3. Mobile delivery tracking demo.
4. Mobile inventory demo.

These are code organization boundaries only. This work does not create or push branches or pull requests.
