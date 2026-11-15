// The site ships as plain HTML with no Next server behind it (3 Nov 2026), so no
// server-side Next advisory can reach it. Run after `npm run build`.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import assert from "node:assert/strict";
import { SORRY } from "../app/yoruba.ts";

const root = join(import.meta.dirname, "..");
const SITE = "https://www.odulearnyoruba.app";
const built = existsSync(join(root, "out"));
const needBuild = (t) => (built ? false : (t.skip("run `npm run build` first"), true));

// A route is exported either as <route>.html or as <route>/index.html; Vercel
// serves both at the same clean URL.
function exported(route) {
  for (const file of [`${route}.html`, join(route, "index.html")]) {
    const path = join(root, "out", file);
    if (existsSync(path)) return readFileSync(path, "utf8");
  }
  return null;
}

const PAGES = [
  ["index", "Odù: learn Yorùbá, tone by tone", `${SITE}`],
  ["fr", "Odù : apprendre le yorùbá, ton par ton", `${SITE}/fr`],
  ["es", "Odù: aprende yorùbá, tono a tono", `${SITE}/es`],
  ["pt", "Odù: aprenda iorubá, tom por tom", `${SITE}/pt`],
  ["privacy", "Privacy Policy | Odù", `${SITE}/privacy`],
  ["delete-account", "Delete your account | Odù", `${SITE}/delete-account`],
];

// Width and height of a PNG, read from its header.
function pngSize(file) {
  const png = readFileSync(file);
  assert.equal(png.subarray(1, 4).toString("latin1"), "PNG", `${file} is not a PNG`);
  return [png.readUInt32BE(16), png.readUInt32BE(20)];
}

test("next.config exports static HTML", async () => {
  const { default: config } = await import("../next.config.mjs");
  assert.equal(config.output, "export");
});

test("every page is in the export, including the two the Play Store links to", (t) => {
  if (needBuild(t)) return;
  for (const [route, title] of PAGES) {
    const html = exported(route);
    assert.ok(html, `${route} was not exported`);
    assert.ok(html.includes(`<title>${title}</title>`), `${route} is missing its title`);
  }
});

test("each page names its own canonical URL and has its own share card", (t) => {
  if (needBuild(t)) return;
  for (const [route, title, url] of PAGES) {
    const html = exported(route);
    assert.match(html, new RegExp(`<link rel="canonical" href="${url}/?"`), `${route}: canonical is not ${url}`);
    assert.ok(html.includes(`<meta property="og:title" content="${title}"`), `${route}: og:title`);
    assert.match(html, new RegExp(`<meta property="og:url" content="${url}/?"`), `${route}: og:url`);
    assert.ok(html.includes(`<meta property="og:image" content="${SITE}/og.png"`), `${route}: og:image`);
    assert.ok(html.includes('<meta name="twitter:card" content="summary_large_image"'), `${route}: twitter card`);
    assert.ok(html.includes(`<meta name="twitter:image" content="${SITE}/og.png"`), `${route}: twitter image`);
  }
});

test("the landing page keeps its links to the policy pages, contact and the studio", (t) => {
  if (needBuild(t)) return;
  const html = exported("index");
  for (const href of [
    "/privacy",
    "/delete-account",
    "mailto:peejay4mi@gmail.com",
    "https://www.ax3media.net",
    "https://play.google.com/store/apps/details?id=com.odu001.app",
  ]) {
    assert.ok(html.includes(`href="${href}"`), `no link to ${href}`);
  }
});

test("the assets the pages point at are in the export", (t) => {
  if (needBuild(t)) return;
  for (const file of ["brand/google-play-badge.png", "patterns/adire-indigo.svg", "favicon.svg", "favicon.ico"]) {
    assert.ok(existsSync(join(root, "out", file)), `${file} is missing from out/`);
  }
  assert.deepEqual(pngSize(join(root, "out", "og.png")), [1200, 630], "og.png must be 1200x630");
  assert.deepEqual(pngSize(join(root, "out", "apple-touch-icon.png")), [180, 180]);
  // An .ico starts 00 00 01 00.
  assert.equal(readFileSync(join(root, "out", "favicon.ico")).readUInt32LE(0), 0x00010000);
  const head = exported("index");
  assert.ok(head.includes('href="/favicon.ico"') && head.includes('href="/apple-touch-icon.png"'), "icons are not linked");
});

test("sitemap and robots are in the export and agree with each other", (t) => {
  if (needBuild(t)) return;
  const sitemap = readFileSync(join(root, "out", "sitemap.xml"), "utf8");
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.deepEqual(locs, [`${SITE}/`, `${SITE}/fr`, `${SITE}/es`, `${SITE}/pt`, `${SITE}/privacy`, `${SITE}/delete-account`]);
  // Each home page lists all four languages as alternates.
  assert.equal([...sitemap.matchAll(/hreflang="(en|fr|es|pt)"/g)].length, 16, "hreflang alternates in the sitemap");
  const robots = readFileSync(join(root, "out", "robots.txt"), "utf8");
  assert.match(robots, /^User-Agent: \*\s+Allow: \//m);
  assert.ok(robots.includes(`Sitemap: ${SITE}/sitemap.xml`));
});

test("the 404 page is designed, says sorry in Yorùbá and offers two ways out", (t) => {
  if (needBuild(t)) return;
  const html = readFileSync(join(root, "out", "404.html"), "utf8");
  assert.ok(html.includes(`<h1 lang="yo"`) && html.includes(SORRY), "no Yorùbá word on the 404 page");
  assert.ok(html.includes('href="/"'), "no link home");
  assert.ok(html.includes("https://play.google.com/store/apps/details?id=com.odu001.app"), "no link to Google Play");
  assert.match(html, /<meta name="robots" content="noindex/);
});

test("the structured data is valid, honest and has no rating", (t) => {
  if (needBuild(t)) return;
  const blocks = [...exported("index").matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.equal(blocks.length, 1);
  const data = JSON.parse(blocks[0][1]);
  assert.equal(data["@context"], "https://schema.org");
  assert.equal(data["@type"], "MobileApplication");
  assert.equal(data.name, "Odù");
  assert.equal(data.operatingSystem, "Android");
  assert.equal(data.applicationCategory, "EducationalApplication");
  assert.deepEqual(data.publisher, { "@type": "Organization", name: "AX3 Media", url: "https://www.ax3media.net" });
  assert.equal(data.offers.price, "0");
  // We do not publish ratings or reviews we cannot show.
  const flat = JSON.stringify(data);
  for (const banned of ["aggregateRating", "review", "ratingValue", "ratingCount"]) {
    assert.ok(!flat.includes(banned), `structured data must not include ${banned}`);
  }
});
