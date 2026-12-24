// Photographs the real demos into dist/assets/: npm run capture
import { mkdir, writeFile } from 'node:fs/promises';
import { languages } from '../src/site.mjs';
import { shots } from '../src/sections/demos.mjs';
import { openBrowser } from './browser.mjs';
import { createServer } from './serve.mjs';

const assets = new URL('../dist/assets/', import.meta.url);
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

// The phone frame keeps its thin outline; everything around it becomes transparent.
const phoneStyle = 'html,body,#demo-app,.phone-stage,.delivery-demo,.mobile-demo{background:transparent!important}.phone-frame{box-shadow:none!important}';

// The demo wraps the inventory total onto two lines at this width; keep it on one in the photograph.
const inventoryStyle = '.summary-card>strong{font-size:22px!important;white-space:nowrap}';

const demos = {
  inventory: { path: '/demos/inventory/index.html', viewport: { width: 1100, height: 900 }, selector: '.inventory-app', quality: 72, style: inventoryStyle },
  delivery: {
    path: '/demos/delivery/index.html', viewport: { width: 600, height: 900 }, selector: '.phone-frame', quality: 82, phone: true, style: phoneStyle,
    // Start the 40 second journey and photograph it about halfway.
    async prepare(page) {
      await page.evaluate(`document.querySelector('[data-action="toggle"]').click()`);
      await wait(21000);
    },
  },
  mobile: { path: '/demos/mobile-inventory/index.html', viewport: { width: 600, height: 900 }, selector: '.phone-frame', quality: 82, phone: true, style: phoneStyle },
};

const server = createServer();
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const browser = await openBrowser();
try {
  await mkdir(assets, { recursive: true });
  for (const [name, demo] of Object.entries(demos)) {
    for (const lang of languages) {
      for (const theme of ['light', 'dark']) {
        const page = await browser.openPage({ ...demo.viewport, scale: 2, storage: { 'pawki-theme': theme } });
        await page.goto(`http://127.0.0.1:${server.address().port}${demo.path}?lang=${lang}`);
        await page.evaluate(`document.head.insertAdjacentHTML('beforeend', ${JSON.stringify(`<style>${demo.style}</style>`)})`);
        if (demo.phone) {
          await page.send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
        }
        await demo.prepare?.(page);
        const box = await page.evaluate(`(()=>{const b=document.querySelector('${demo.selector}').getBoundingClientRect();return{x:b.x+scrollX,y:b.y+scrollY,width:b.width,height:b.height}})()`);
        // Phones include the 1px outline drawn outside the frame. The desktop app is cropped to its top part.
        const clip = demo.phone
          ? { x: box.x - 1, y: box.y - 1, width: box.width + 2, height: box.height + 2, scale: 1 }
          : { x: box.x, y: box.y, width: box.width, height: shots[name].height / 2, scale: 1 };
        const { data } = await page.send('Page.captureScreenshot', { format: 'webp', quality: demo.quality, clip, captureBeyondViewport: true });
        const image = Buffer.from(data, 'base64');
        const file = `${name}-${lang}-${theme}.webp`;
        await writeFile(new URL(file, assets), image);
        console.log(`${file}  ${clip.width * 2}x${clip.height * 2}  ${Math.round(image.length / 1024)} KB`);
        const errors = page.errors.filter(error => !error.endsWith('/favicon.ico'));
        if (errors.length) throw new Error(`${file}: ${errors.join('\n')}`);
        await page.close();
      }
    }
  }
} finally {
  await browser.close();
  server.close();
}
