// Yorùbá spelling is the product. A tone mark over a dotted vowel only stacks
// when the text is NFC (U+1ECD + U+0300, not o + two combining marks in some
// other order), so every Yorùbá string and every built page is checked here.
// The second half guards the copy rules: no emoji, no claims we cannot prove.
// Run after `npm run build`.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import assert from "node:assert/strict";
// Node strips the types from this file on import (it holds only erasable syntax).
import { TONE_WORDS, YORUBA_STRINGS } from "../app/yoruba.ts";

const root = join(import.meta.dirname, "..");
const indexPath = join(root, "out", "index.html");

function codePoints(text) {
  return [...text].map((c) => c.codePointAt(0).toString(16).toUpperCase().padStart(4, "0")).join(" ");
}

// The page text without tags, scripts or styles: what a visitor reads.
function visibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ");
}

test("every Yorùbá string on the site is NFC-normalised", () => {
  assert.ok(YORUBA_STRINGS.length >= 6);
  for (const text of YORUBA_STRINGS) {
    assert.equal(text, text.normalize("NFC"), `"${text}" is not NFC (${codePoints(text)})`);
  }
});

test("the three tone words are spelled with the exact code points", () => {
  // Dotted o is one character (U+1ECD); only the tone mark combines.
  assert.deepEqual(
    TONE_WORDS.map((w) => codePoints(w.yo)),
    ["1ECD 006B 1ECD 0300", "1ECD 006B 1ECD", "1ECD 006B 1ECD 0301"],
  );
  assert.deepEqual(TONE_WORDS.map((w) => w.en), ["canoe, vehicle", "husband", "hoe"]);
});

test("no source file under app/ holds un-normalised text", () => {
  const files = readdirSync(join(root, "app"), { recursive: true }).filter((f) => /\.(tsx?|css)$/.test(f));
  assert.ok(files.length > 0);
  for (const file of files) {
    const source = readFileSync(join(root, "app", file), "utf8");
    assert.equal(source, source.normalize("NFC"), `app/${file} has text that is not NFC`);
  }
});

test("the built landing page shows every Yorùbá string, still NFC", (t) => {
  if (!existsSync(indexPath)) return t.skip("run `npm run build` first");
  const html = readFileSync(indexPath, "utf8");
  assert.equal(html, html.normalize("NFC"), "out/index.html is not NFC");
  const text = visibleText(html);
  for (const word of YORUBA_STRINGS) {
    assert.ok(text.includes(word), `"${word}" is not on the built page`);
  }
});

test("the tone words are marked up as Yorùbá for screen readers and fonts", (t) => {
  if (!existsSync(indexPath)) return t.skip("run `npm run build` first");
  const html = readFileSync(indexPath, "utf8");
  for (const { yo } of TONE_WORDS) {
    assert.match(html, new RegExp(`<p lang="yo"[^>]*>${yo}</p>`), `${yo} has no lang="yo"`);
  }
});

test("the built landing page has no emoji, no crowd claim and no em dash", (t) => {
  if (!existsSync(indexPath)) return t.skip("run `npm run build` first");
  const html = readFileSync(indexPath, "utf8");
  // The copyright sign counts as pictographic in Unicode; it is the one allowed.
  const emoji = html.replaceAll("©", "").match(/\p{Extended_Pictographic}/gu);
  assert.equal(emoji, null, `emoji in the built page: ${emoji?.join(" ")}`);
  assert.doesNotMatch(html, /thousands/i, "a 'thousands' claim is back");
  assert.doesNotMatch(html, /coming soon/i, "the page promises an iPhone date we do not have");
  assert.doesNotMatch(visibleText(html), /—/, "em dash in the page copy");
});
