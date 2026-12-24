// Writes the static pages and stylesheet into dist/. No dependencies.
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { languages, site } from '../src/site.mjs';
import { renderPage, renderRoot } from '../src/page.mjs';

const dist = new URL('../dist/', import.meta.url);
const styles = new URL('../src/styles/', import.meta.url);

// base.css comes first, then one file per section in alphabetical order.
const sheets = (await readdir(styles)).filter(file => file.endsWith('.css') && file !== 'base.css').sort();
const css = await Promise.all(['base.css', ...sheets].map(file => readFile(new URL(file, styles), 'utf8')));
await writeFile(new URL('styles.css', dist), css.join('\n'));

for (const lang of languages) {
  await mkdir(new URL(`${lang}/`, dist), { recursive: true });
  await writeFile(new URL(`${lang}/index.html`, dist), renderPage(lang));
}
await writeFile(new URL('index.html', dist), renderRoot());
console.log(`Built ${languages.map(lang => `/${lang}/`).join(', ')} and /`);
if (!site.url) console.warn('Set the public address in src/site.mjs (or SITE_URL) before publishing.');
