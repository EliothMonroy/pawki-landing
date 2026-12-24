import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

// This small browser fixture exercises the real, pre-paint theme script.
function loadTheme({ saved, dark = false, storageBlocked = false } = {}) {
  const root = { dataset: {} };
  const themeColor = { content: '#f7f8fb' };
  const storage = new Map(saved === undefined ? [] : [['pawki-theme', saved]]);
  const media = {
    matches: dark,
    addEventListener(type, callback) { if (type === 'change') this.onChange = callback; },
  };
  const window = { matchMedia: () => media };
  const localStorage = {
    getItem(key) { if (storageBlocked) throw new Error('Storage blocked'); return storage.get(key) ?? null; },
    setItem(key, value) { if (storageBlocked) throw new Error('Storage blocked'); storage.set(key, value); },
  };
  runInNewContext(readFileSync(new URL('../dist/theme.js', import.meta.url), 'utf8'), {
    window, localStorage,
    document: { documentElement: root, querySelector: () => themeColor },
  });
  return {
    root, themeColor, storage, theme: window.PawkiTheme,
    setSystemDark(value) { media.matches = value; media.onChange({ matches: value }); },
  };
}

test('first visit follows the system before the app renders', () => {
  for (const dark of [false, true]) {
    const page = loadTheme({ dark });
    assert.equal(page.theme.getPreference(), 'system');
    assert.equal(page.root.dataset.theme, dark ? 'dark' : 'light');
    assert.equal(page.themeColor.content, dark ? '#101624' : '#f7f8fb');
  }
});

test('system mode follows later device changes', () => {
  const page = loadTheme();
  page.setSystemDark(true);
  assert.equal(page.root.dataset.theme, 'dark');
  page.setSystemDark(false);
  assert.equal(page.root.dataset.theme, 'light');
});

test('saved explicit choices override the system and survive reloads', () => {
  for (const preference of ['light', 'dark']) {
    const page = loadTheme({ saved: preference, dark: preference !== 'dark' });
    assert.equal(page.theme.getPreference(), preference);
    assert.equal(page.root.dataset.theme, preference);
    page.setSystemDark(true);
    page.setSystemDark(false);
    assert.equal(page.root.dataset.theme, preference);
  }
});

test('manual choices update the page and persist for the next visit', () => {
  const page = loadTheme();
  page.theme.setPreference('dark');
  assert.equal(page.root.dataset.theme, 'dark');
  assert.equal(page.themeColor.content, '#101624');
  assert.equal(page.storage.get('pawki-theme'), 'dark');
  const reloaded = loadTheme({ saved: page.storage.get('pawki-theme') });
  assert.equal(reloaded.root.dataset.theme, 'dark');
  page.theme.setPreference('light');
  assert.equal(page.root.dataset.theme, 'light');
  assert.equal(page.storage.get('pawki-theme'), 'light');
});

test('returning to system mode immediately applies the current device setting', () => {
  const page = loadTheme({ saved: 'light', dark: true });
  page.theme.setPreference('system');
  assert.equal(page.root.dataset.theme, 'dark');
  assert.equal(page.storage.get('pawki-theme'), 'system');
  page.setSystemDark(false);
  assert.equal(page.root.dataset.theme, 'light');
});

test('invalid saved preferences fall back to system mode', () => {
  const page = loadTheme({ saved: 'unexpected', dark: true });
  assert.equal(page.theme.getPreference(), 'system');
  assert.equal(page.root.dataset.theme, 'dark');
});

test('blocked storage still permits changing themes for the current visit', () => {
  const page = loadTheme({ storageBlocked: true, dark: true });
  assert.equal(page.root.dataset.theme, 'dark');
  assert.doesNotThrow(() => page.theme.setPreference('light'));
  assert.equal(page.root.dataset.theme, 'light');
  assert.equal(page.theme.getPreference(), 'light');
});
