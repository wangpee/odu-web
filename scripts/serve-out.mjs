// Serves the built site (out/) the way Vercel does: clean URLs, the headers
// from vercel.json on every response, 404.html for anything missing, and no
// Next server; text is gzipped and hashed assets are cached, as on Vercel, so a
// Lighthouse run against it is a fair one. Used to screenshot and check exactly
// what ships, including that the Content-Security-Policy does not block
// anything the pages need.
//
//   node scripts/serve-out.mjs [port]     (default 3048)
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { gzipSync } from 'node:zlib';

const project = join(import.meta.dirname, '..');
const root = join(project, 'out');
const port = Number(process.argv[2] ?? 3048);
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

// The catch-all rule in vercel.json, applied to every response as Vercel does.
const { headers: rules } = JSON.parse(readFileSync(join(project, 'vercel.json'), 'utf8'));
const siteHeaders = Object.fromEntries(
  (rules.find((rule) => rule.source === '/(.*)')?.headers ?? []).map((h) => [h.key, h.value]),
);

function resolve(urlPath) {
  const clean = normalize(decodeURIComponent(urlPath.split('?')[0])).replace(/^([/\\]|\.\.)+/, '');
  for (const candidate of [clean, `${clean}.html`, join(clean, 'index.html')]) {
    const file = join(root, candidate);
    if (file.startsWith(root) && existsSync(file) && statSync(file).isFile()) return file;
  }
  return null;
}

const server = createServer((req, res) => {
  let file = null;
  try {
    file = resolve(req.url ?? '/');
  } catch {
    // A malformed escape in the URL: treat it as not found.
  }
  const status = file ? 200 : 404;
  const served = file ?? join(root, '404.html');
  const type = TYPES[extname(served)] ?? 'application/octet-stream';
  const headers = { ...siteHeaders, 'content-type': type };
  // Next gives everything under /_next/static a content hash, so it never changes.
  headers['cache-control'] = (req.url ?? '').startsWith('/_next/static/') ? 'public, max-age=31536000, immutable' : 'public, max-age=0, must-revalidate';
  let body = readFileSync(served);
  const compressible = ['text/', 'javascript', 'json', 'xml'].some((kind) => type.includes(kind));
  if (compressible && String(req.headers['accept-encoding'] ?? '').includes('gzip')) {
    body = gzipSync(body);
    headers['content-encoding'] = 'gzip';
    headers.vary = 'Accept-Encoding';
  }
  res.writeHead(status, headers);
  res.end(body);
});
server.on('error', (error) => {
  console.error(error.code === 'EADDRINUSE' ? `Port ${port} is already in use: another copy is probably still running.` : error.message);
  process.exit(1);
});
server.listen(port, '127.0.0.1', () => console.log(`out/ on http://localhost:${port}`));
