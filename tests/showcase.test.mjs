import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { languages } from '../src/site.mjs';
import { renderPage } from '../src/page.mjs';
import { shots } from '../src/sections/demos.mjs';

const assets = new URL('../dist/assets/', import.meta.url);

// Width and height from a WebP header (lossy, lossless, or extended).
function webpSize(data) {
  assert.equal(data.toString('ascii', 0, 4) + data.toString('ascii', 8, 12), 'RIFFWEBP');
  const chunk = data.toString('ascii', 12, 16);
  if (chunk === 'VP8X') return { width: data.readUIntLE(24, 3) + 1, height: data.readUIntLE(27, 3) + 1 };
  if (chunk === 'VP8L') return { width: (data.readUInt32LE(21) & 0x3fff) + 1, height: ((data.readUInt32LE(21) >> 14) & 0x3fff) + 1 };
  return { width: data.readUInt16LE(26) & 0x3fff, height: data.readUInt16LE(28) & 0x3fff };
}

test('every demo has a light and dark capture per language at the declared size', () => {
  for (const [name, size] of Object.entries(shots)) {
    for (const lang of languages) {
      for (const theme of ['light', 'dark']) {
        const file = `${name}-${lang}-${theme}.webp`;
        const data = readFileSync(new URL(file, assets));
        assert.deepEqual(webpSize(data), size, `${file} has a different size; update shots or run npm run capture`);
        assert.ok(data.length < 100_000, `${file} is too heavy`);
      }
    }
  }
});

for (const lang of languages) {
  test(`/${lang}/ links to the three demos in its own language`, () => {
    const links = [...renderPage(lang).matchAll(/href="(\/demos\/(?:inventory|delivery|mobile-inventory)\/[^"]*)"/g)].map(match => match[1]);
    assert.deepEqual(new Set(links), new Set(['inventory', 'delivery', 'mobile-inventory'].map(demo => `/demos/${demo}/index.html?lang=${lang}`)));
  });
}
