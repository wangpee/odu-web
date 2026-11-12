// Writes the adire pattern tile the site uses as a background.
//
//   node scripts/make-pattern.mjs
//
// The motifs (rings, waves, dot comb, leaf) are the same line drawings the app
// draws in odu/scripts/make-patterns.mjs, after the starch-resist adire of
// Abeokuta and Osogbo. The app rasterises them to PNG; the site keeps them as
// one small SVG so they stay sharp at any density.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TILE = 96;
const C = TILE / 2;

function ring(cx, cy) {
  return [17, 11, 5].map((r) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`).join('') +
    `<circle cx="${cx}" cy="${cy}" r="1.4" class="d"/>`;
}

function waves(x, y) {
  return [12, 24, 36]
    .map((dy) => `<path d="M${x + 4} ${y + dy}q5 -5 10 0t10 0t10 0t10 0"/>`)
    .join('');
}

function comb(cx, cy) {
  const dots = Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2;
    const x = (cx + Math.cos(a) * 15).toFixed(2);
    const y = (cy + Math.sin(a) * 15).toFixed(2);
    return `<circle cx="${x}" cy="${y}" r="1.6" class="d"/>`;
  });
  return dots.join('') + `<circle cx="${cx}" cy="${cy}" r="6"/><circle cx="${cx}" cy="${cy}" r="1.4" class="d"/>`;
}

function leaf(cx, cy) {
  return (
    `<path d="M${cx - 17} ${cy}Q${cx} ${cy - 15} ${cx + 17} ${cy}Q${cx} ${cy + 15} ${cx - 17} ${cy}Z"/>` +
    `<path d="M${cx - 12} ${cy}H${cx + 12}M${cx - 4} ${cy - 5}V${cy + 5}M${cx + 4} ${cy - 5}V${cy + 5}"/>`
  );
}

function tile(stroke) {
  // Thin lines between cells echo the folded-cloth grid of adire.
  const grid = `<path class="g" d="M0 .5H${TILE}M.5 0V${TILE}M0 ${C}H${TILE}M${C} 0V${TILE}"/>`;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${TILE}" height="${TILE}" viewBox="0 0 ${TILE} ${TILE}">` +
    `<style>*{fill:none;stroke:${stroke};stroke-width:1.3;stroke-linecap:round}.d{fill:${stroke};stroke:none}.g{stroke-width:.8;stroke-opacity:.6}</style>` +
    grid + ring(C / 2, C / 2) + waves(C, 0) + comb(C / 2, C + C / 2) + leaf(C + C / 2, C + C / 2) +
    `</svg>\n`
  );
}

const out = join(import.meta.dirname, '..', 'public', 'patterns');
mkdirSync(out, { recursive: true });
// One tile in the app's pattern indigo. Each surface sets its own opacity in CSS.
writeFileSync(join(out, 'adire-indigo.svg'), tile('#5B76B8'));
console.log('wrote', join(out, 'adire-indigo.svg'));
