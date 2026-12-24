import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const demos = new URL('../dist/demos/', import.meta.url);
const read = file => readFileSync(new URL(file, demos), 'utf8');
const pages = {
  'index.html': 'gallery.js',
  'inventory/index.html': 'inventory/app.js',
  'delivery/index.html': 'delivery/app.js',
  'mobile-inventory/index.html': 'mobile-inventory/app.js',
};

test('every demo page loads the shared shell that adds the contact prompt', () => {
  for (const [page, script] of Object.entries(pages)) {
    assert.ok(read(page).includes(`src="/demos/${script}"`), `${page} must load ${script}`);
    assert.match(read(script), /import\s*\{[^}]*\binitShell\b[^}]*\}\s*from\s*'[./]+(shared\/)?ui\.js'/, `${script} must import the shell`);
    assert.match(read(script), /\binitShell\(\{/, `${script} must start the shell`);
  }
});

// Just enough of a browser to run the shell: elements remember their markup and listeners.
function element() {
  const children = new Map();
  const listeners = {};
  return {
    innerHTML: '', dataset: {},
    addEventListener(type, listener) { listeners[type] = listener; },
    click() { listeners.click(); },
    focus() {},
    setAttribute() {},
    querySelector(selector) {
      if (!children.has(selector)) children.set(selector, element());
      return children.get(selector);
    },
    querySelectorAll() {
      return ['en', 'es'].map(lang => Object.assign(this.querySelector(`[data-demo-lang="${lang}"]`), { dataset: { demoLang: lang } }));
    },
  };
}

async function startShell(options = {}) {
  const host = element();
  const app = element();
  app.after = (...nodes) => { app.added = [...(app.added || []), ...nodes]; };
  globalThis.location = new URL('https://pawki.test/demos/inventory/index.html?lang=es');
  globalThis.localStorage = { getItem: () => null, setItem() {} };
  globalThis.history = { replaceState() {} };
  globalThis.window = { PawkiTheme: { getPreference: () => 'system', setPreference() {} } };
  globalThis.document = {
    documentElement: {},
    createElement: element,
    querySelector: selector => selector === '#demo-shell' ? host : selector === '#demo-app' ? app : null,
  };
  // A fresh module instance per test, so each one reads the language from the address again.
  const { initShell } = await import(`../dist/demos/shared/ui.js?${Math.random()}`);
  initShell({ title: { en: 'Demo', es: 'Demo' }, subtitle: { en: '', es: '' }, ...options });
  return { host, app, switchTo: lang => host.querySelector(`[data-demo-lang="${lang}"]`).click() };
}

const hrefs = html => [...html.matchAll(/href="([^"]*)"/g)].map(match => match[1]);

test('a demo offers the contact section and the other demos, in the current language', async () => {
  const { host, app, switchTo } = await startShell();
  assert.equal(app.added.length, 1);
  const [prompt] = app.added;

  assert.match(prompt.innerHTML, /¿Quieres algo así para tu negocio\?/);
  assert.deepEqual(hrefs(prompt.innerHTML), ['/es/#contact', '/demos/index.html?lang=es']);
  assert.ok(hrefs(host.innerHTML).includes('/es/'), 'brand links to the Spanish landing page');

  switchTo('en');
  assert.equal(app.added.length, 1, 'switching language must reuse the prompt');
  assert.match(prompt.innerHTML, /Want something like this for your business\?/);
  assert.deepEqual(hrefs(prompt.innerHTML), ['/en/#contact', '/demos/index.html?lang=en']);
  assert.ok(hrefs(host.innerHTML).includes('/en/'), 'brand links to the English landing page');
});

test('the gallery offers the way back to the landing page instead', async () => {
  const { app, switchTo } = await startShell({ isGallery: true });
  assert.deepEqual(hrefs(app.added[0].innerHTML), ['/es/#contact', '/es/']);
  switchTo('en');
  assert.deepEqual(hrefs(app.added[0].innerHTML), ['/en/#contact', '/en/']);
  assert.match(read('gallery.js'), /isGallery:\s*true/);
});
