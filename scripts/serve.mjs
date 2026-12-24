import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8' };

export function createServer() {
  return http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      const pathname = decodeURIComponent(url.pathname);
      let file = path.resolve(root, `.${pathname}`);
      if (!`${file}${path.sep}`.startsWith(root)) { res.writeHead(403); return res.end(); }
      if ((await stat(file)).isDirectory()) {
        // Match static hosts: /en redirects to /en/, which serves its index page.
        if (!pathname.endsWith('/')) { res.writeHead(301, { Location: `/${path.relative(root, file)}/${url.search}` }); return res.end(); }
        file = path.join(file, 'index.html');
      }
      const contents = await readFile(file);
      res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      res.end(contents);
    } catch { res.writeHead(404); res.end('Not found'); }
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  createServer().listen(4173, '127.0.0.1', () => console.log('Pawki preview: http://127.0.0.1:4173'));
}
