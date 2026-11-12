// Screenshots with a headless Chromium, for milestone reviews.
//
//   node scripts/shoot.mjs <name> <route> [width] [height] [scale]
//   node scripts/shoot.mjs m1-hero-390 . 390 844
//   node scripts/shoot.mjs m1-privacy-390 privacy 390 3000
//
// Writes docs/screens/<name>.png. A tall height captures the whole scroll.
// The route has no leading slash ("." is the home page): Git Bash rewrites an
// argument that starts with "/" into a Windows path, and the shot comes out
// blank. Shoots the dev server on port 3047 unless SHOOT_BASE names another
// origin (for example the built site served by scripts/serve-out.mjs).
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const [name, route = '.', width = '390', height = '844', scale = '2'] = process.argv.slice(2);
if (!name) {
  console.error('usage: node scripts/shoot.mjs <name> <route> [width] [height] [scale]');
  process.exit(1);
}
// Playwright's headless shell: the desktop Chrome and Edge on the studio machine
// hand the URL to their running window and never write the file.
const CHROME = join(
  process.env.LOCALAPPDATA,
  'ms-playwright/chromium_headless_shell-1208/chrome-headless-shell-win64/chrome-headless-shell.exe'
);
const dir = join(import.meta.dirname, '..', 'docs', 'screens');
mkdirSync(dir, { recursive: true });
const out = join(dir, `${name}.png`);
const base = process.env.SHOOT_BASE ?? 'http://localhost:3047';
const path = route === '.' ? '/' : `/${route}`;

execFileSync(
  CHROME,
  [
    '--disable-gpu',
    '--hide-scrollbars',
    `--window-size=${width},${height}`,
    `--force-device-scale-factor=${scale}`,
    // Real time, not a virtual-time budget, so web fonts have swapped in.
    '--timeout=8000',
    `--screenshot=${out}`,
    `${base}${path}`,
  ],
  { stdio: 'pipe', timeout: 120000 }
);
console.log('wrote', out);
