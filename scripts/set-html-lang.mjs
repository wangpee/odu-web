// After `next build`: the site has one root layout, which writes <html lang="en">
// on every page. The French, Spanish and Portuguese pages are exported to
// out/fr, out/es and out/pt; this sets their lang attribute to match, so screen
// readers and search engines read each page in its own language.
//
//   node scripts/set-html-lang.mjs     (run by `npm run build`)
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'out');

for (const lang of ['fr', 'es', 'pt']) {
  // Next exports a route as <route>.html or <route>/index.html.
  const file = [join(out, `${lang}.html`), join(out, lang, 'index.html')].find((f) => existsSync(f));
  if (!file) throw new Error(`no exported page for /${lang}`);
  const html = readFileSync(file, 'utf8');
  if (!html.includes('<html lang="en"')) throw new Error(`/${lang}: no <html lang="en"> to replace`);
  writeFileSync(file, html.replace('<html lang="en"', `<html lang="${lang}"`));
  console.log(`set lang="${lang}" in ${file.slice(out.length + 1)}`);
}
