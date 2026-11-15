// The home page in the four languages Odù teaches from: / (English), /fr, /es
// and /pt. Run after `npm run build`.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import assert from "node:assert/strict";

const root = join(import.meta.dirname, "..");
const SITE = "https://www.odulearnyoruba.app";
const built = existsSync(join(root, "out", "index.html"));
const needBuild = (t) => (built ? false : (t.skip("run `npm run build` first"), true));

function exported(route) {
  for (const file of [`${route}.html`, join(route, "index.html")]) {
    const path = join(root, "out", file);
    if (existsSync(path)) return readFileSync(path, "utf8");
  }
  return null;
}

const HOMES = { en: "index", fr: "fr", es: "es", pt: "pt" };
const PATHS = { en: "/", fr: "/fr", es: "/es", pt: "/pt" };

test("each home page carries its own lang; the policy pages stay English", (t) => {
  if (needBuild(t)) return;
  for (const [lang, route] of Object.entries(HOMES)) {
    assert.match(exported(route), new RegExp(`<html lang="${lang}"`), `/${route} is not lang="${lang}"`);
  }
  for (const route of ["privacy", "delete-account", "404"]) {
    assert.match(exported(route), /<html lang="en"/, `${route} should be English`);
  }
});

test("each home page links all four languages and x-default with hreflang", (t) => {
  if (needBuild(t)) return;
  for (const route of Object.values(HOMES)) {
    const html = exported(route);
    for (const [lang, path] of Object.entries(PATHS)) {
      const href = path === "/" ? `${SITE}/?` : `${SITE}${path}`;
      assert.match(html, new RegExp(`<link rel="alternate" hrefLang="${lang}" href="${href}"`), `${route}: hreflang ${lang}`);
    }
    assert.match(html, new RegExp(`<link rel="alternate" hrefLang="x-default" href="${SITE}/?"`), `${route}: x-default`);
  }
});

test("the language menu is on every page and marks the one in use", (t) => {
  if (needBuild(t)) return;
  for (const [lang, route] of [...Object.entries(HOMES), ["en", "privacy"], ["en", "delete-account"], ["en", "404"]]) {
    const html = exported(route);
    const menu = html.match(/<details class="lang-menu">[\s\S]*?<\/details>/)?.[0];
    assert.ok(menu, `${route}: no language menu`);
    for (const [l, path] of Object.entries(PATHS)) assert.ok(menu.includes(`href="${path}"`), `${route}: menu has no ${l}`);
    assert.equal(menu.match(/aria-current="page"/g)?.length, 1, `${route}: one language marked current`);
    assert.match(menu, new RegExp(`href="${PATHS[lang]}"[^>]*aria-current="page"`), `${route}: ${lang} not marked`);
  }
});

test("every language has the same sections, questions and play buttons as English", (t) => {
  if (needBuild(t)) return;
  const shape = (html) => ({
    sections: [...html.matchAll(/<section id="([^"]+)"/g)].map((m) => m[1]),
    questions: html.match(/<details>/g)?.length ?? 0,
    buttons: html.match(/class="audio-button"/g)?.length ?? 0,
    screens: html.match(/src="\/screens\/[^"]+"/g)?.length ?? 0,
  });
  const english = shape(exported("index"));
  assert.ok(english.sections.includes("languages"), "no languages section");
  for (const route of ["fr", "es", "pt"]) assert.deepEqual(shape(exported(route)), english, route);
});

test("the translated pages have no English copy left in them", (t) => {
  if (needBuild(t)) return;
  const english = ["Before you download", "Free to start", "What is inside", "Everyday words", "Ten questions a day", "Tone marks", "Privacy Policy", "Get it on Google Play", "Hear "];
  for (const route of ["fr", "es", "pt"]) {
    const visible = exported(route)
      .replace(/<script[\s\S]*?<\/script>/g, " ")
      .replace(/<link[^>]*>|<meta[^>]*>/g, " ");
    for (const phrase of english) assert.ok(!visible.includes(phrase), `/${route} still says "${phrase}"`);
  }
});

test("every page names the new domain and none the old one", (t) => {
  if (needBuild(t)) return;
  for (const route of [...Object.values(HOMES), "privacy", "delete-account"]) {
    const html = exported(route);
    assert.ok(!html.includes("odu.ax3media.net"), `${route} still names odu.ax3media.net`);
  }
  assert.ok(!readFileSync(join(root, "out", "sitemap.xml"), "utf8").includes("ax3media.net"));
});
