import test from 'node:test';
import assert from 'node:assert/strict';
import { languages } from '../src/site.mjs';
import { renderPage } from '../src/page.mjs';

const count = (html, pattern) => (html.match(pattern) || []).length;
const section = (html, id) => {
  const match = html.match(new RegExp(`<section id="${id}"[\\s\\S]*?</section>`));
  assert.ok(match, `Missing section #${id}`);
  return match[0];
};

for (const lang of languages) {
  const html = renderPage(lang);

  test(`/${lang}/ has three services and three steps`, () => {
    assert.equal(count(section(html, 'services'), /<article class="service-card">/g), 3);
    assert.equal(count(section(html, 'approach'), /<li>/g), 3);
  });

  test(`/${lang}/ introduces the person behind Pawki`, () => {
    assert.match(section(html, 'about'), /Elioth Monroy/);
  });

  test(`/${lang}/ answers five questions without JavaScript`, () => {
    const faq = section(html, 'faq');
    assert.equal(count(faq, /<details\b/g), 5);
    assert.equal(count(faq, /<summary>/g), 5);
  });
}
