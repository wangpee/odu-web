// Copies real app screens from the odu repo into public/screens as small WebP
// files. Each is cropped from the top to a 1:2 phone shape and resized to
// 540x1080 (shown at up to 270px wide, so sharp on a 2x display).
//
//   node scripts/make-screens.mjs
//
// Reads ../odu (never writes there). Uses the sharp that ships with Next.
import { mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const ODU = join(import.meta.dirname, '..', '..', 'odu');
const OUT = join(import.meta.dirname, '..', 'public', 'screens');

const SCREENS = {
  home: 'store-assets/captures/home.png',
  lessons: 'store-assets/captures/lessons.png',
  alphabet: 'docs/screens/m4-alphabet.png',
  tones: 'docs/screens/m4-tones.png',
  games: 'docs/screens/g4-games.png',
  story: 'docs/screens/m4-reader-p1.png',
};

mkdirSync(OUT, { recursive: true });
let total = 0;
for (const [name, source] of Object.entries(SCREENS)) {
  const input = join(ODU, source);
  const { width } = await sharp(input).metadata();
  const out = join(OUT, `${name}.webp`);
  await sharp(input)
    .extract({ left: 0, top: 0, width, height: width * 2 })
    .resize(540, 1080)
    .webp({ quality: 80 })
    .toFile(out);
  const { size } = statSync(out);
  total += size;
  console.log(`${name}.webp  ${(size / 1024).toFixed(1)} KB  from odu/${source}`);
}
console.log(`total ${(total / 1024).toFixed(1)} KB`);
