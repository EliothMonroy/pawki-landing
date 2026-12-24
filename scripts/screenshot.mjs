// Visual check: node scripts/screenshot.mjs <path> <output.png> [width=1440] [theme=light] [height=full page]
import { writeFile } from 'node:fs/promises';
import { openBrowser } from './browser.mjs';
import { createServer } from './serve.mjs';

const [route = '/en/', output = 'screenshot.png', width = 1440, theme = 'light', height] = process.argv.slice(2);
const server = createServer();
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const browser = await openBrowser();
try {
  const page = await browser.openPage({ width: Number(width), height: Number(height) || 900, scale: 1, storage: { 'pawki-theme': theme } });
  await page.goto(`http://127.0.0.1:${server.address().port}${route}`);
  const overflow = await page.evaluate('document.documentElement.scrollWidth-innerWidth');
  await writeFile(output, await page.screenshot({ fullPage: !height }));
  console.log(JSON.stringify({ output, url: await page.evaluate('location.pathname+location.search'), horizontalOverflow: overflow, errors: page.errors }));
} finally {
  await browser.close();
  server.close();
}
