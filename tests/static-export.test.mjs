// The site ships as plain HTML with no Next server behind it (3 Nov 2026), so no
// server-side Next advisory can reach it. Run after `npm run build`.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import assert from "node:assert/strict";

const root = join(import.meta.dirname, "..");

// A route is exported either as <route>.html or as <route>/index.html; Vercel
// serves both at the same clean URL.
function exported(route) {
  for (const file of [`${route}.html`, join(route, "index.html")]) {
    const path = join(root, "out", file);
    if (existsSync(path)) return readFileSync(path, "utf8");
  }
  return null;
}

test("next.config exports static HTML", async () => {
  const { default: config } = await import("../next.config.mjs");
  assert.equal(config.output, "export");
});

test("every page is in the export, including the two the Play Store links to", (t) => {
  if (!existsSync(join(root, "out"))) return t.skip("run `npm run build` first");
  for (const [route, title] of [
    ["index", "Odù: learn Yorùbá, tone by tone"],
    ["privacy", "Privacy Policy — Odù"],
    ["delete-account", "Delete your account — Odù"],
  ]) {
    const html = exported(route);
    assert.ok(html, `${route} was not exported`);
    assert.ok(html.includes(`<title>${title}</title>`), `${route} is missing its title`);
  }
});

test("the landing page keeps its links to the policy pages, contact and the studio", (t) => {
  if (!existsSync(join(root, "out"))) return t.skip("run `npm run build` first");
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

test("the assets the landing page points at are in the export", (t) => {
  if (!existsSync(join(root, "out"))) return t.skip("run `npm run build` first");
  for (const file of ["brand/google-play-badge.png", "patterns/adire-indigo.svg", "favicon.svg"]) {
    assert.ok(existsSync(join(root, "out", file)), `${file} is missing from out/`);
  }
});
