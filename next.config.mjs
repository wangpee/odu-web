import path from 'node:path';
import { fileURLToPath } from 'node:url';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Three static pages: export plain HTML so Vercel serves files with no Next
  // server behind them, which keeps this site out of every server-side advisory.
  output: 'export',
  // A stray lockfile in the home folder otherwise becomes Turbopack's root.
  turbopack: { root: path.dirname(fileURLToPath(import.meta.url)) },
};

export default nextConfig;
