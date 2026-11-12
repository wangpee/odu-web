// Yorùbá spelling is the product. A tone mark over a dotted vowel only stacks
// when the text is NFC (U+1ECD + U+0300, not o + two combining marks in some
// other order), so every Yorùbá string and every built page is checked here,
// and every string is checked against the app's own source: the site never
// spells a word the app does not.
// Run after `npm run build`.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import assert from "node:assert/strict";
// Node strips the types from this file on import (it holds only erasable syntax).
import {
  SORRY,
  AUDIO_WORDS,
  EVERYDAY_WORDS,
  TONE_WORDS,
  YORUBA_SOURCES,
  YORUBA_STRINGS,
} from "../app/yoruba.ts";

const root = join(import.meta.dirname, "..");
const odu = join(root, "..", "odu");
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
  assert.ok(YORUBA_STRINGS.length >= 20);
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

test("every Yorùbá string is spelled exactly as the app spells it", (t) => {
  if (!existsSync(odu)) return t.skip("the odu repo is not on this machine");
  for (const [text, source] of Object.entries(YORUBA_SOURCES)) {
    const file = join(odu, source);
    assert.ok(existsSync(file), `odu/${source} does not exist`);
    const app = readFileSync(file, "utf8").normalize("NFC");
    assert.ok(app.includes(text), `"${text}" (${codePoints(text)}) is not in odu/${source}`);
  }
});

test("each everyday word is in the app's vocabulary with the same meaning", (t) => {
  const file = join(odu, "src/data/vocabulary.ts");
  if (!existsSync(file)) return t.skip("the odu repo is not on this machine");
  const vocabulary = readFileSync(file, "utf8").normalize("NFC");
  for (const { yo, en } of EVERYDAY_WORDS) {
    // A vocabulary row reads ['Plain', 'Tonal', 'English'].
    assert.ok(vocabulary.includes(`'${yo}', '${en}'`), `no row pairing "${yo}" with "${en}"`);
  }
});

test("every word with a recording slot is listed, with a unique file-safe slug", () => {
  const slugs = AUDIO_WORDS.map((w) => w.slug);
  assert.equal(new Set(slugs).size, slugs.length, "two words share a slug");
  assert.ok(AUDIO_WORDS.length >= 6 && AUDIO_WORDS.length <= 10, "the spec asks for 6 to 10 spoken words");
  for (const { slug, yo } of AUDIO_WORDS) {
    assert.match(slug, /^[a-z0-9]+(-[a-z0-9]+)*$/, `"${slug}" is not a safe file name`);
    assert.ok(YORUBA_STRINGS.includes(yo), `"${yo}" has no source recorded in YORUBA_SOURCES`);
  }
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
  // Every string is on the landing page except the one the 404 page uses.
  const text = visibleText(html);
  const lost = visibleText(readFileSync(join(root, "out", "404.html"), "utf8"));
  for (const word of YORUBA_STRINGS) {
    const where = word === SORRY ? lost : text;
    assert.ok(where.includes(word), `"${word}" is not on the built page`);
  }
});

test("the spoken words are marked up as Yorùbá for screen readers and fonts", (t) => {
  if (!existsSync(indexPath)) return t.skip("run `npm run build` first");
  const html = readFileSync(indexPath, "utf8");
  for (const { yo } of AUDIO_WORDS) {
    assert.match(html, new RegExp(`<p lang="yo"[^>]*>${yo}</p>`), `${yo} has no lang="yo"`);
  }
});
