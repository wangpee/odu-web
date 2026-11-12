// Draws the share image (public/og.png, 1200x630) and the icons.
//
//   node scripts/make-og.mjs
//
// The image is a small HTML page, laid out with the site's own tokens and set
// in real Literata and Inter, photographed by the headless browser. Drawing it
// in a browser rather than as an SVG through an image library matters here:
// the tone marks have to stack over the under-dots exactly as they do on the
// site, and only a real text engine with the real font does that.
//
// Fonts come from the odu repo's node_modules (read only), as data URIs, so
// nothing is fetched. Icons are resized from the app's own store icon.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { TONE_WORDS } from '../app/yoruba.ts';
import { openPage, sleep } from './lib/headless.mjs';

const ROOT = join(import.meta.dirname, '..');
const ODU = join(ROOT, '..', 'odu');
const PUBLIC = join(ROOT, 'public');
const fontDir = join(ODU, 'node_modules', '@expo-google-fonts');

function fontFace(family, weight, file) {
  if (!existsSync(file)) throw new Error(`Font not found: ${file}`);
  const data = readFileSync(file).toString('base64');
  return `@font-face { font-family: '${family}'; font-weight: ${weight}; src: url(data:font/ttf;base64,${data}) format('truetype'); }`;
}

const pattern = readFileSync(join(PUBLIC, 'patterns', 'adire-indigo.svg')).toString('base64');
// Pitch of the second syllable decides where its dash sits.
const LEVEL = { high: 6, mid: 16, low: 26 };

const rows = TONE_WORDS.map(
  (word) => `
    <li>
      <span class="yo">${word.yo}</span>
      <span class="en">${word.en}</span>
      <svg width="104" height="52" viewBox="0 0 64 32">
        <path d="M0 6H64M0 16H64M0 26H64" stroke="#DDD1BA" stroke-width="1"/>
        <path d="M8 ${LEVEL[word.pitches[0]]}H26M38 ${LEVEL[word.pitches[1]]}H56" stroke="#7A5C1C" stroke-width="4" stroke-linecap="round"/>
      </svg>
    </li>`,
).join('');

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><style>
${fontFace('Literata', 600, join(fontDir, 'literata', '600SemiBold', 'Literata_600SemiBold.ttf'))}
${fontFace('Inter', 500, join(fontDir, 'inter', '500Medium', 'Inter_500Medium.ttf'))}
* { box-sizing: border-box; margin: 0; padding: 0; }
body { width: 1200px; height: 630px; background: #0B1020; color: #F3EDE0; font-family: Inter, sans-serif; font-weight: 500; position: relative; overflow: hidden; }
body::before { content: ''; position: absolute; inset: 0; background: url(data:image/svg+xml;base64,${pattern}) 0 0 / 96px 96px; opacity: 0.16; }
.frame { position: absolute; inset: 0; padding: 64px 72px; display: grid; grid-template-columns: 1fr 440px; column-gap: 56px; align-items: center; }
.brand { position: absolute; top: 56px; left: 72px; display: flex; align-items: center; gap: 16px; font: 600 40px Literata, serif; }
.eyebrow { font-size: 20px; letter-spacing: 0.14em; text-transform: uppercase; color: #A4AABD; }
h1 { margin-top: 20px; font: 600 80px/1.04 Literata, serif; letter-spacing: -0.02em; }
.left { padding-top: 72px; }
.cloth { position: relative; padding: 28px 24px 0 0; }
.cloth::before { content: ''; position: absolute; inset: 0 0 32px 48px; border: 1px solid #22335C; border-radius: 28px; background: url(data:image/svg+xml;base64,${pattern}) 0 0 / 96px 96px, #1A2747; }
ul { position: relative; list-style: none; background: #F2EBDD; color: #1C1912; border: 1px solid #DDD1BA; border-radius: 14px; }
li { display: grid; grid-template-columns: 1fr auto; align-items: center; padding: 10px 32px 20px; }
li + li { border-top: 1px solid #DDD1BA; }
.yo { grid-column: 1; font: 600 68px/1.2 Literata, serif; letter-spacing: -0.01em; }
.en { grid-column: 1; margin-top: 8px; font-size: 22px; color: #6A604F; }
svg { grid-column: 2; grid-row: 1 / span 2; }
</style></head><body>
  <div class="brand">
    <svg width="34" height="40" viewBox="0 0 120 140"><g stroke="#C9A24B" fill="#C9A24B" stroke-linecap="round"><circle cx="60" cy="66" r="34" fill="none" stroke-width="13.5"/><circle cx="60" cy="122" r="8" stroke="none"/><line x1="78" y1="26" x2="99" y2="12" stroke-width="9"/></g></svg>
    <span>Odù</span>
  </div>
  <div class="frame">
    <div class="left">
      <p class="eyebrow">A Yorùbá course for Android</p>
      <h1>In Yorùbá, the tone is the word.</h1>
    </div>
    <div class="cloth"><ul>${rows}</ul></div>
  </div>
</body></html>`;

const page = await openPage();
try {
  const { send, evaluate } = page;
  await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
  const { frameTree } = await send('Page.getFrameTree');
  await send('Page.setDocumentContent', { frameId: frameTree.frame.id, html });
  await evaluate('document.fonts.ready.then(() => true)');
  const loaded = await evaluate(`[...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family).join(',')`);
  if (!loaded.includes('Literata') || !loaded.includes('Inter')) throw new Error(`fonts did not load (${loaded})`);
  await sleep(300);
  const shot = await send('Page.captureScreenshot', { format: 'png' });
  const og = join(PUBLIC, 'og.png');
  // A palette PNG is a third of the size and the flat brand colours lose nothing.
  await sharp(Buffer.from(shot.data, 'base64')).png({ palette: true, colours: 128, compressionLevel: 9 }).toFile(og);
  console.log(`og.png  ${(readFileSync(og).length / 1024).toFixed(1)} KB`);
} finally {
  page.close();
}

// ---- Icons, from the app's own store icon ----
const appIcon = join(ODU, 'store-assets', 'app-icon-512.png');
await sharp(appIcon).resize(180, 180).png({ compressionLevel: 9 }).toFile(join(PUBLIC, 'apple-touch-icon.png'));
console.log('apple-touch-icon.png  180x180');

// favicon.ico: an .ico file is a 22-byte directory in front of an ordinary PNG.
const png32 = await sharp(appIcon).resize(32, 32).png({ compressionLevel: 9 }).toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(1, 4); // one image
header.writeUInt8(32, 6); // width
header.writeUInt8(32, 7); // height
header.writeUInt8(0, 8); // no palette
header.writeUInt8(0, 9); // reserved
header.writeUInt16LE(1, 10); // colour planes
header.writeUInt16LE(32, 12); // bits per pixel
header.writeUInt32LE(png32.length, 14); // size of the PNG
header.writeUInt32LE(22, 18); // where it starts
writeFileSync(join(PUBLIC, 'favicon.ico'), Buffer.concat([header, png32]));
console.log('favicon.ico  32x32');
