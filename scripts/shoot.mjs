// Screenshots with a headless Chromium, driven over the DevTools protocol so a
// shot can follow a scroll, a tap or an open <details>.
//
//   node scripts/shoot.mjs <name> <route> [width] [height] [scale] [options]
//   node scripts/shoot.mjs m2-full-390 . 390 844 2 --full
//   node scripts/shoot.mjs m2-faq-open . 1440 900 1 --clip=#questions --do="document.querySelector('details').open = true"
//   node scripts/shoot.mjs m2-ios . 390 844 2 --ua=ios
//
// Writes docs/screens/<name>.png and prints any console error the page raised
// (a Content-Security-Policy refusal counts as one).
//
//   --full          the whole page, not just the first screen
//   --clip=<css>    just that element (it may be anywhere on the page)
//   --do=<js>       run this in the page first; a returned promise is awaited
//   --wait=<ms>     pause after --do and before the shot (default 500)
//   --ua=ios        pretend to be an iPhone
//
// The route has no leading slash ("." is the home page): Git Bash rewrites an
// argument that starts with "/" into a Windows path. Shoots the dev server on
// port 3047 unless SHOOT_BASE names another origin (for example the built site
// served by scripts/serve-out.mjs).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { openPage, sleep } from './lib/headless.mjs';

const args = process.argv.slice(2);
const positional = args.filter((a) => !a.startsWith('--'));
const options = Object.fromEntries(
  args.filter((a) => a.startsWith('--')).map((a) => {
    const [key, ...rest] = a.slice(2).split('=');
    return [key, rest.length ? rest.join('=') : true];
  }),
);
const [name, route = '.', width = '390', height = '844', scale = '2'] = positional;
if (!name) {
  console.error('usage: node scripts/shoot.mjs <name> <route> [width] [height] [scale] [--full] [--clip=css] [--do=js] [--wait=ms] [--ua=ios]');
  process.exit(1);
}

const IOS_UA =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
const dir = join(import.meta.dirname, '..', 'docs', 'screens');
mkdirSync(dir, { recursive: true });
const out = join(dir, `${name}.png`);
const base = process.env.SHOOT_BASE ?? 'http://localhost:3047';
const url = `${base}${route === '.' ? '/' : `/${route}`}`;

const page = await openPage();
try {
  const { send, once, evaluate, errors } = page;
  const w = Number(width);
  const h = Number(height);
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: Number(scale), mobile: w < 768 });
  if (options.ua === 'ios') {
    await send('Emulation.setUserAgentOverride', { userAgent: IOS_UA, platform: 'iPhone' });
    await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  }

  const loaded = once('Page.loadEventFired');
  await send('Page.navigate', { url });
  await loaded;
  await evaluate('document.fonts.ready.then(() => true)');
  if (options.full || options.clip) {
    // Below-the-fold images are lazy: walk down the page as a reader would so
    // they load, wait for each, then go back to the top. (Flipping them to
    // eager instead would change the markup under React and log a mismatch.)
    await evaluate(`(async () => {
      const root = document.documentElement;
      for (let y = 0; y < root.scrollHeight; y += innerHeight / 2) {
        scrollTo({ top: y, behavior: 'instant' });
        await new Promise((r) => setTimeout(r, 60));
      }
      await Promise.all([...document.images].map((img) => img.decode().catch(() => {})));
      scrollTo({ top: 0, behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 150));
      return true;
    })()`);
  }
  if (typeof options.do === 'string') await evaluate(`Promise.resolve((() => { ${options.do} })()).then(() => true)`);
  await sleep(Number(options.wait ?? 500));

  let clip;
  if (typeof options.clip === 'string') {
    clip = await evaluate(`(() => { const r = document.querySelector(${JSON.stringify(options.clip)}).getBoundingClientRect(); return { x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: r.height, scale: 1 }; })()`);
  } else if (options.full) {
    const { cssContentSize } = await send('Page.getLayoutMetrics');
    clip = { x: 0, y: 0, width: w, height: Math.ceil(cssContentSize.height), scale: 1 };
  }
  const shot = await send('Page.captureScreenshot', {
    format: 'png',
    ...(clip ? { clip, captureBeyondViewport: true } : {}),
  });
  writeFileSync(out, Buffer.from(shot.data, 'base64'));
  console.log('wrote', out);
  if (errors.length) console.log(`console errors (${errors.length}):\n  ${errors.join('\n  ')}`);
  else console.log('no console errors');
} finally {
  page.close();
}
