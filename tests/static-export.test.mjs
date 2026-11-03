// The site ships as plain HTML with no Next server behind it (3 Nov 2026), so no
// server-side Next advisory can reach it. Run after `npm run build`.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import assert from "node:assert/strict";

const root = join(import.meta.dirname, "..");

test("next.config exports static HTML", async () => {
  const { default: config } = await import("../next.config.mjs");
  assert.equal(config.output, "export");
});

test("every page is in the export, including the two the Play Store links to", (t) => {
  if (!existsSync(join(root, "out"))) return t.skip("run `npm run build` first");
  for (const [file, title] of [
    ["index.html", "Odù — Learn Yorùbá"],
    ["privacy.html", "Privacy Policy — Odù"],
    ["delete-account.html", "Delete your account — Odù"],
  ]) {
    const html = readFileSync(join(root, "out", file), "utf8");
    assert.ok(html.includes(`<title>${title}</title>`), `${file} is missing its title`);
  }
});
