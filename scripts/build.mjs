// Writes the static pages and stylesheet into dist/. No dependencies.
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { languages, site } from '../src/site.mjs';
import { renderPage, renderRoot } from '../src/page.mjs';
import { robots, sitemap } from '../src/head.mjs';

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

// Both files need the public address; without it, remove any left over from an earlier build.
for (const [name, render] of [['sitemap.xml', sitemap], ['robots.txt', robots]]) {
  const file = new URL(name, dist);
  if (site.url) await writeFile(file, render(site.url));
  else await rm(file, { force: true });
}
if (!site.url) console.warn('No public address, so the preview image, canonical and language links, sitemap.xml and robots.txt are left out. Set SITE_URL (or the address in src/site.mjs) before publishing.');
