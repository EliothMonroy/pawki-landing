// Renders the link preview images: npm run og-image. Needs Chrome and a connection for Google Fonts.
import { mkdir, mkdtemp, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { logo } from '../src/icons.mjs';
import { languages } from '../src/site.mjs';
import { openBrowser } from './browser.mjs';
import { createServer } from './serve.mjs';

const copy = {
  en: { headline: ['Inventory, delivery', 'and business apps.'], tagline: 'Built around how you work.', size: 72 },
  es: { headline: ['Apps para tu', 'inventario,', 'tus entregas', 'y tu negocio.'], tagline: 'Hechas a tu manera de trabajar.', size: 74 },
};
const fonts = 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@500;700&family=Manrope:wght@700;800&display=block';

const template = (lang, screenshot) => `<!doctype html>
<html lang="${lang}">
<meta charset="UTF-8">
<link rel="stylesheet" href="${fonts}">
<style>
  * { box-sizing:border-box; margin:0; }
  body { position:relative; width:1200px; height:630px; overflow:hidden; background:#f7f8fb; color:#172136; font-family:'DM Sans',sans-serif; }
  .copy { position:absolute; inset:0 auto 0 64px; width:660px; display:flex; flex-direction:column; justify-content:center; gap:36px; }
  .brand { display:flex; align-items:center; gap:16px; font-family:Manrope,sans-serif; font-size:46px; font-weight:800; letter-spacing:-.05em; line-height:1; }
  .brand svg { width:68px; height:68px; color:#3055e8; }
  .brand small { display:block; margin-top:6px; font-family:'DM Sans',sans-serif; font-size:17px; font-weight:700; letter-spacing:.2em; }
  h1 { font-family:Manrope,sans-serif; font-size:${copy[lang].size}px; font-weight:800; line-height:1.06; letter-spacing:-.05em; }
  p { color:#3055e8; font-size:37px; font-weight:700; letter-spacing:-.025em; line-height:1.2; }
  .shot { position:absolute; top:64px; left:768px; width:980px; border-radius:14px; box-shadow:0 24px 70px #17213638; }
</style>
<div class="copy">
  <div class="brand">${logo}<span>pawki<small>TECHNOLOGIES</small></span></div>
  <h1>${copy[lang].headline.join('<br>')}</h1>
  <p>${copy[lang].tagline}</p>
</div>
<img class="shot" src="${screenshot}" alt="">
</html>`;

const assets = new URL('../dist/assets/', import.meta.url);
await mkdir(assets, { recursive: true });
const work = await mkdtemp(path.join(tmpdir(), 'pawki-og-'));
const server = createServer();
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
let browser;
try {
  browser = await openBrowser();
  for (const lang of languages) {
    const demo = await browser.openPage({ width: 1100, height: 900, scale: 1.5, storage: { 'pawki-theme': 'light' } });
    await demo.goto(`http://127.0.0.1:${server.address().port}/demos/inventory/index.html?lang=${lang}`);
    const screenshot = path.join(work, `demo-${lang}.png`);
    await writeFile(screenshot, await demo.screenshot({ selector: '.inventory-app' }));
    // The demo pages declare no icon, so Chrome's own favicon request is expected to miss.
    const errors = demo.errors.filter(error => !error.endsWith('/favicon.ico'));
    if (errors.length) throw new Error(`The inventory demo failed:\n${errors.join('\n')}`);
    await demo.close();

    const file = path.join(work, `og-${lang}.html`);
    await writeFile(file, template(lang, pathToFileURL(screenshot).href));
    const card = await browser.openPage({ width: 1200, height: 630, scale: 1 });
    await card.goto(pathToFileURL(file).href);
    // A fallback font would still make an image, so stop unless both web fonts really loaded.
    const missing = await card.evaluate(`Promise.all(['800 80px Manrope', '700 37px "DM Sans"'].map(font => document.fonts.load(font).then(faces => faces.length ? '' : font, () => font))).then(results => results.filter(Boolean))`);
    if (missing.length) throw new Error(`Fonts did not load: ${missing.join(', ')}`);
    await card.evaluate('document.querySelector(".shot").decode()');
    const output = new URL(`og-${lang}.png`, assets);
    await writeFile(output, await card.screenshot({ selector: 'body' }));
    await card.close();
    console.log(`dist/assets/og-${lang}.png (${Math.round((await stat(output)).size / 1024)} KB)`);
  }
} finally {
  await browser?.close();
  server.close();
  await rm(work, { recursive: true, force: true });
}
