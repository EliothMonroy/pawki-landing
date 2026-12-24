import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const origin = 'https://pawki.test';
const filesIn = directory => readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
  const file = path.join(directory, entry.name);
  return entry.isDirectory() ? filesIn(file) : [file];
});
const pages = filesIn(path.join(root, 'demos')).filter(file => file.endsWith('.html'));
const attributes = tag => Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*(["'])(.*?)\2/gs)].map(match => [match[1].toLowerCase(), match[3]]));

// Follow explicit HTML, stylesheet, and module resources, including nested imports.
// CSP covers runtime-created requests; this check catches missing local files too.
function resourceReferences(source, extension) {
  const references = [];
  if (extension === '.html' || extension === '.js') {
    for (const match of source.matchAll(/<(script|link|img|source|video|audio|iframe|object|embed)\b[^>]*>/gi)) {
      const attrs = attributes(match[0]);
      const reference = match[1].toLowerCase() === 'link' ? attrs.href : attrs.src || attrs.data;
      if (reference) references.push({ reference, image: match[1].toLowerCase() === 'img' || attrs.rel === 'icon' });
      if (attrs.poster) references.push({ reference: attrs.poster, image: true });
    }
  }
  if (extension === '.css') {
    for (const match of source.matchAll(/url\(\s*(["']?)([^)"']+)\1\s*\)|@import\s+(["'])([^"']+)\3/gi)) {
      references.push({ reference: (match[2] || match[4]).trim(), image: true });
    }
  }
  if (extension === '.js') {
    for (const pattern of [/\b(?:import|export)\s+(?:[^;"']*?\s+from\s*)?(["'])([^"']+)\1/g, /\bimport\s*\(\s*(["'])([^"']+)\1\s*\)/g]) {
      for (const match of source.matchAll(pattern)) {
        assert.match(match[2], /^(?:\.\.?\/|\/)/, `Module import must use a local path: ${match[2]}`);
        references.push({ reference: match[2], image: false });
      }
    }
  }
  return references;
}

for (const page of pages) {
  const route = `/${path.relative(root, page).split(path.sep).join('/')}`;

  test(`${route} restricts resources and connections with an early content policy`, () => {
    const html = readFileSync(page, 'utf8');
    const meta = [...html.matchAll(/<meta\b[^>]*>/gi)].find(match => attributes(match[0])['http-equiv']?.toLowerCase() === 'content-security-policy');
    assert.ok(meta, 'Missing Content-Security-Policy');
    assert.ok(meta.index < html.search(/<(?:script|link)\b/i), 'Policy must precede resource loading');
    const policy = new Map(attributes(meta[0]).content.split(';').filter(part => part.trim()).map(part => {
      const [directive, ...sources] = part.trim().split(/\s+/);
      return [directive, sources];
    }));
    for (const directive of ['default-src', 'connect-src', 'object-src', 'base-uri', 'form-action']) {
      assert.deepEqual(policy.get(directive), ["'none'"], `${directive} must deny requests`);
    }
    assert.deepEqual(new Set(policy.get('script-src')), new Set(["'self'"]));
    assert.deepEqual(new Set(policy.get('style-src')), new Set(["'self'", "'unsafe-inline'"]));
    assert.deepEqual(new Set(policy.get('img-src')), new Set(["'self'", 'data:']));
    for (const [directive, sources] of policy) {
      assert.ok(sources.every(source => ["'none'", "'self'", "'unsafe-inline'", 'data:'].includes(source)), `${directive} allows an external resource`);
    }
  });

  test(`${route} has a complete local resource graph`, () => {
    const pending = [route];
    const visited = new Set();
    while (pending.length) {
      const current = pending.pop();
      if (visited.has(current)) continue;
      visited.add(current);
      const file = path.join(root, decodeURIComponent(current));
      assert.ok(statSync(file).isFile(), `Missing resource: ${current}`);
      const extension = path.extname(file);
      if (!['.html', '.css', '.js'].includes(extension)) continue;
      for (const { reference, image } of resourceReferences(readFileSync(file, 'utf8'), extension)) {
        if (reference.startsWith('#')) continue;
        if (image && /^data:image\//i.test(reference)) continue;
        const url = new URL(reference, `${origin}${current}`);
        assert.equal(url.origin, origin, `${current} loads an external resource: ${reference}`);
        pending.push(url.pathname);
      }
    }
  });
}
