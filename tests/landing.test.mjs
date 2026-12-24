import test from 'node:test';
import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { languages } from '../src/site.mjs';
import { renderPage, renderRoot } from '../src/page.mjs';

const root = fileURLToPath(new URL('../dist/', import.meta.url));

for (const lang of languages) {
  const html = renderPage(lang);
  test(`/${lang}/ is complete without JavaScript`, () => {
    assert.match(html, new RegExp(`<html lang="${lang}">`));
    assert.equal(html.match(/<h1\b/g).length, 1);
    assert.doesNotMatch(html, /undefined|\[object Object\]/);
  });

  test(`/${lang}/ links resolve to real files and sections`, () => {
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    assert.equal(new Set(ids).size, ids.length, 'Duplicate id');
    for (const [, target] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      if (target.startsWith('#')) assert.ok(ids.includes(target.slice(1)), `Missing section ${target}`);
      if (!/^\/(?!\/)/.test(target)) continue;
      const file = path.join(root, target.split(/[?#]/)[0]);
      assert.ok(statSync(file.endsWith('/') ? `${file}index.html` : file).isFile(), `Missing ${target}`);
    }
  });

  test(`/${lang}/ offers a working email link`, () => {
    assert.match(html, /href="mailto:[^"?@]+@[^"?@]+\.[^"?]+/);
  });
}

test('the root page links to both languages when JavaScript is off', () => {
  const html = renderRoot();
  for (const lang of languages) assert.match(html, new RegExp(`href="/${lang}/"`));
});
