import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { publicAddress } from '../src/site.mjs';
import { robots, sitemap } from '../src/head.mjs';
import { renderPage, renderRoot } from '../src/page.mjs';

const url = 'https://pawki.test';
const pages = {
  '/': options => renderRoot(options),
  '/en/': options => renderPage('en', options),
  '/es/': options => renderPage('es', options),
};
const attributes = tag => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(match => [match[1], match[2]]));
// Metadata lives in <head>; the body has its own relative navigation links.
function metadata(html) {
  const head = html.slice(0, html.indexOf('</head>'));
  const tags = name => [...head.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'g'))].map(match => attributes(match[0]));
  const meta = tags('meta');
  const links = tags('link');
  return {
    title: head.match(/<title>(.*?)<\/title>/)[1],
    meta: key => meta.filter(tag => tag.name === key || tag.property === key).map(tag => tag.content),
    canonical: links.filter(tag => tag.rel === 'canonical').map(tag => tag.href),
    alternates: links.filter(tag => tag.rel === 'alternate').map(tag => [tag.hreflang, tag.href]),
  };
}
const expectedAlternates = [['en', `${url}/en/`], ['es', `${url}/es/`], ['x-default', `${url}/`]];

for (const [route, render] of Object.entries(pages)) {
  const lang = route === '/es/' ? 'es' : 'en';

  test(`${route} describes itself for search results and shared links`, () => {
    const page = metadata(render({ url: '' }));
    const [description] = page.meta('description');
    assert.ok(page.title.length <= 60, `Title is ${page.title.length} characters`);
    assert.ok(description.length <= 155, `Description is ${description.length} characters`);
    assert.deepEqual(page.meta('og:type'), ['website']);
    assert.deepEqual(page.meta('og:site_name'), ['Pawki Technologies']);
    assert.deepEqual(page.meta('og:title'), [page.title]);
    assert.deepEqual(page.meta('og:description'), [description]);
    assert.deepEqual(page.meta('og:locale'), [lang === 'es' ? 'es_MX' : 'en_US']);
    assert.deepEqual(page.meta('og:locale:alternate'), [lang === 'es' ? 'en_US' : 'es_MX']);
    assert.deepEqual(page.meta('twitter:card'), ['summary_large_image']);
  });

  test(`${route} has absolute canonical, language and preview links when the address is known`, () => {
    const page = metadata(render({ url }));
    assert.deepEqual(page.canonical, [`${url}${route}`]);
    assert.deepEqual(page.alternates, expectedAlternates);
    assert.deepEqual(page.meta('og:url'), [`${url}${route}`]);
    assert.deepEqual(page.meta('og:image'), [`${url}/assets/og-${lang}.png`]);
    assert.deepEqual(page.meta('og:image:width'), ['1200']);
    assert.deepEqual(page.meta('og:image:height'), ['630']);
    assert.ok(page.meta('og:image:alt')[0]);
  });

  test(`${route} leaves out every tag that needs an address when there is none`, () => {
    const html = render({ url: '' });
    const page = metadata(html);
    assert.deepEqual(page.canonical, []);
    assert.deepEqual(page.alternates, []);
    for (const key of ['og:url', 'og:image', 'og:image:width', 'og:image:height', 'og:image:alt']) assert.deepEqual(page.meta(key), [], key);
    assert.doesNotMatch(html.slice(0, html.indexOf('</head>')), /(?:href|content|src)=""|(?:canonical|og:url|og:image)/);
  });
}

test('the sitemap lists every page with the same language alternates', () => {
  const xml = sitemap(url);
  assert.deepEqual([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]), [`${url}/`, `${url}/en/`, `${url}/es/`]);
  const entries = xml.match(/<url>.*?<\/url>/gs);
  for (const entry of entries) {
    assert.deepEqual([...entry.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)].map(match => [match[1], match[2]]), expectedAlternates);
  }
});

test('robots.txt points to the sitemap', () => {
  assert.match(robots(url), new RegExp(`^Sitemap: ${url}/sitemap\\.xml$`, 'm'));
});

test('the public address must be an absolute site root', () => {
  assert.equal(publicAddress(''), '');
  assert.equal(publicAddress('https://pawki.test/'), url);
  for (const value of ['pawki.test', '/', 'ftp://pawki.test', 'https://pawki.test/site', 'https://pawki.test/?a=1']) {
    assert.throws(() => publicAddress(value), /address/i, value);
  }
});

for (const lang of ['en', 'es']) {
  test(`the ${lang} preview image is a 1200x630 PNG under 300 KB`, () => {
    const file = new URL(`../dist/assets/og-${lang}.png`, import.meta.url);
    const header = readFileSync(file).subarray(0, 24);
    assert.equal(header.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert.equal(header.subarray(12, 16).toString('ascii'), 'IHDR');
    assert.equal(header.readUInt32BE(16), 1200);
    assert.equal(header.readUInt32BE(20), 630);
    assert.ok(statSync(file).size < 300 * 1024);
  });
}
