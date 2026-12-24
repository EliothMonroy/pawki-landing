import test from 'node:test';
import assert from 'node:assert/strict';
import contact from '../src/sections/contact.mjs';
import { languages, site } from '../src/site.mjs';

const expected = {
  en: {
    subject: 'An idea for Pawki',
    body: 'Hi Pawki,\r\n\r\nWhat my business does:\r\n\r\n\r\nWhat I want to build or fix:\r\n\r\n\r\nWhen I need it:\r\n\r\n',
  },
  es: {
    subject: 'Una idea para Pawki',
    body: 'Hola, Pawki:\r\n\r\nA qué se dedica mi negocio:\r\n\r\n\r\nQué quiero crear o arreglar:\r\n\r\n\r\nPara cuándo lo necesito:\r\n\r\n',
  },
};

for (const lang of languages) {
  const html = contact(lang);

  test(`/${lang}/ email button prefills the subject and body`, () => {
    const href = html.match(/href="(mailto:[^"]+)"/)[1].replaceAll('&amp;', '&');
    const [address, query] = href.slice('mailto:'.length).split('?');
    assert.equal(address, site.contactEmail);
    // decodeURIComponent, not URLSearchParams: mail apps read "+" literally.
    const fields = Object.fromEntries(query.split('&').map(pair => pair.split('=').map(decodeURIComponent)));
    assert.deepEqual(fields, expected[lang]);
    assert.doesNotMatch(query, /[+\s]/);
  });

  test(`/${lang}/ shows the address as text, with a copy button that needs JavaScript`, () => {
    const text = html.replace(/<[^>]*>/g, '\n').split('\n');
    assert.ok(text.includes(site.contactEmail), 'Address is not visible text');
    assert.match(html, /<button type="button"[^>]*data-copy-email[^>]*\shidden>/);
    assert.match(html, /aria-live="polite"/);
  });
}
