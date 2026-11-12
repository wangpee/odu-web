// Adds up what a first visit to the home page downloads before any lazy image:
// the HTML, the stylesheets and scripts it references, the fonts it preloads and
// the images it loads eagerly. Run after `next build`.
//
//   node scripts/first-load.mjs
//
// "wire" is the gzip size for text (Vercel compresses at least that well) and
// the file size for fonts and images, which are already compressed.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

const out = join(import.meta.dirname, '..', 'out');
const html = readFileSync(join(out, 'index.html'), 'utf8');

const refs = new Set();
for (const m of html.matchAll(/<link[^>]+rel="stylesheet"[^>]*>|<link[^>]+rel="preload"[^>]*>|<script[^>]+src="[^"]+"[^>]*>|<img[^>]*>/g)) {
  const tag = m[0];
  if (tag.startsWith('<img') && /loading="lazy"/.test(tag)) continue;
  const url = tag.match(/(?:href|src)="([^"]+)"/)?.[1];
  if (url?.startsWith('/')) refs.add(url);
}

const rows = [['/index.html', Buffer.from(html)]];
for (const url of refs) {
  const file = join(out, url);
  if (existsSync(file)) rows.push([url, readFileSync(file)]);
}

const groups = {};
let raw = 0;
let wire = 0;
for (const [url, body] of rows) {
  const text = /\.(html|css|js|svg)$/.test(url);
  const sent = text ? gzipSync(body).length : body.length;
  const kind = url.endsWith('.woff2') ? 'fonts' : url.endsWith('.js') ? 'js' : url.endsWith('.css') ? 'css' : url.endsWith('.html') ? 'html' : 'images';
  groups[kind] = (groups[kind] ?? 0) + sent;
  raw += body.length;
  wire += sent;
}
const kb = (n) => `${(n / 1024).toFixed(1)} KB`;
for (const [kind, size] of Object.entries(groups)) console.log(`${kind.padEnd(7)} ${kb(size)}`);
console.log(`files   ${rows.length}`);
console.log(`total   ${kb(wire)} on the wire (${kb(raw)} uncompressed)`);
