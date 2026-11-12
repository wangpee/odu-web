// Rules the built landing page must keep: the copy standard (CRAFT.md), no dead
// controls, light images, and a download bar that stays out of the way.
// Run after `npm run build`.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import assert from "node:assert/strict";
import { AUDIO_WORDS } from "../app/yoruba.ts";

const root = join(import.meta.dirname, "..");
const indexPath = join(root, "out", "index.html");
const built = existsSync(indexPath);
const html = built ? readFileSync(indexPath, "utf8") : "";
const needBuild = (t) => (built ? false : (t.skip("run `npm run build` first"), true));

// What a visitor reads: no scripts, styles or tags; alt text and labels kept.
const visible = html
  .replace(/<script[\s\S]*?<\/script>/g, " ")
  .replace(/<style[\s\S]*?<\/style>/g, " ")
  .replace(/<!-- -->/g, "")
  .replace(/\s(?:alt|aria-label|content)="([^"]*)"/g, " > $1 <")
  .replace(/<[^>]+>/g, " ")
  .replace(/\s+/g, " ");

// CRAFT.md section 2 and the copy list in DESIGN.md. Stems, so "unlocks" and
// "seamlessly" are caught too.
const BANNED = [
  "delve", "tapestry", "testament", "realm", "landscape", "navigat", "embark", "journey", "elevat",
  "unlock", "unleash", "empower", "seamless", "robust", "leverag", "synerg", "holistic", "cutting-edge",
  "game-changer", "revolutioni", "next-level", "supercharg", "harness", "foster", "bespoke", "meticulous",
  "pivotal", "paramount", "crucial", "vital", "furthermore", "moreover", "additionally", "in conclusion",
  "fast-paced", "ever-evolving", "worth noting", "important to note", "rest assured", "look no further",
  "whether you're", "got you covered", "to the next level", "don't hesitate", "feel free to",
  "at the end of the day", "needless to say", "not just", "not only",
];

test("the copy uses none of the banned words or phrases", (t) => {
  if (needBuild(t)) return;
  const text = visible.toLowerCase().replaceAll("’", "'");
  for (const phrase of BANNED) {
    const found = new RegExp(`\\b${phrase.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&")}`).exec(text);
    assert.equal(found, null, `banned "${phrase}" near: ...${text.slice(Math.max(0, (found?.index ?? 0) - 40), (found?.index ?? 0) + 40)}...`);
  }
});

test("no emoji, exclamation mark, em dash, crowd claim or promised date", (t) => {
  if (needBuild(t)) return;
  // The copyright sign counts as pictographic in Unicode; it is the one allowed.
  const emoji = html.replaceAll("©", "").match(/\p{Extended_Pictographic}/gu);
  assert.equal(emoji, null, `emoji in the built page: ${emoji?.join(" ")}`);
  assert.doesNotMatch(visible, /!/, "exclamation mark in the page copy");
  assert.doesNotMatch(visible, /—/, "em dash in the page copy");
  assert.doesNotMatch(html, /thousands/i, "a 'thousands' claim is back");
  assert.doesNotMatch(html, /coming soon/i, "the page promises an iPhone date we do not have");
  assert.doesNotMatch(visible, /[₦$£€]\s?\d/, "a price is on the page; prices live in Google Play");
});

test("public/audio holds only recordings of listed words, and each gets exactly one button", (t) => {
  const dir = join(root, "public", "audio");
  const files = existsSync(dir) ? readdirSync(dir) : [];
  const slugs = new Set(AUDIO_WORDS.map((w) => w.slug));
  for (const file of files) {
    assert.match(file, /\.mp3$/, `${file} in public/audio is not an MP3`);
    assert.ok(slugs.has(file.replace(/\.mp3$/, "")), `${file} is not a word in AUDIO_WORDS`);
  }
  if (needBuild(t)) return;
  // A word with no file ships no button: nothing on the page is a dead control.
  const buttons = html.match(/class="audio-button"/g)?.length ?? 0;
  const recorded = AUDIO_WORDS.filter((w) => files.includes(`${w.slug}.mp3`)).length;
  assert.equal(buttons, recorded, `${buttons} play buttons for ${recorded} recordings`);
  assert.doesNotMatch(html, /<audio|preload="auto"/, "audio must not load before a tap");
});

test("app screens are real files, sized, lazy and light", (t) => {
  if (needBuild(t)) return;
  const tags = html.match(/<img[^>]+src="\/screens\/[^"]+"[^>]*>/g) ?? [];
  assert.ok(tags.length >= 5, "fewer than five app screens on the page");
  let bytes = 0;
  for (const tag of tags) {
    const src = tag.match(/src="([^"]+)"/)[1];
    const file = join(root, "out", src);
    assert.ok(existsSync(file), `${src} is not in the export`);
    bytes += statSync(file).size;
    assert.match(tag, /width="\d+"/, `${src} has no width`);
    assert.match(tag, /height="\d+"/, `${src} has no height`);
    assert.match(tag, /loading="lazy"/, `${src} is below the fold and should be lazy`);
    assert.match(tag, /alt="[^"]{20,}"/, `${src} needs alt text that describes the screen`);
  }
  assert.ok(bytes < 600 * 1024, `app screens weigh ${Math.round(bytes / 1024)} KB; keep them under 600 KB`);
});

test("every in-page link points at a section that exists", (t) => {
  if (needBuild(t)) return;
  const anchors = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
  assert.ok(anchors.length >= 2);
  for (const id of anchors) assert.ok(html.includes(`id="${id}"`), `#${id} has no target`);
});

test("the questions are native details elements, closed, and one links to account deletion", (t) => {
  if (needBuild(t)) return;
  const faq = html.match(/<section id="questions"[\s\S]*?<\/section>/)[0];
  const count = faq.match(/<details/g).length;
  assert.ok(count >= 5 && count <= 7, `${count} questions; the spec asks for 5 to 7`);
  assert.equal(faq.match(/<summary/g).length, count);
  assert.doesNotMatch(faq, /<details[^>]*\sopen/, "answers ship closed");
  assert.match(faq, /href="\/delete-account"/);
});

test("the phone download bar ships hidden and inert until the visitor scrolls", (t) => {
  if (needBuild(t)) return;
  const bars = html.match(/<div class="sticky-download"[^>]*>/g) ?? [];
  assert.equal(bars.length, 1);
  assert.match(bars[0], /data-shown="false"/);
  assert.match(bars[0], /\sinert/);
  // The CSS that keeps it off desktops must be in the shipped stylesheet.
  const cssDir = join(root, "out", "_next", "static", "chunks");
  const css = readdirSync(cssDir).filter((f) => f.endsWith(".css")).map((f) => readFileSync(join(cssDir, f), "utf8")).join("");
  assert.match(css, /@media \(min-width:\s?(1024px|64rem)\)\{[^}]*\.sticky-download\{display:none\}/, "the bar is not hidden on desktop");
});

// Peejay's decision of 12 Nov 2026: the voice is part of Odù Pro, and the site
// calls it what it is, an AI text-to-speech voice.
test("the voice is described as AI text-to-speech and as part of Pro, never as free", (t) => {
  if (needBuild(t)) return;
  const text = (markup) => markup.replace(/<!-- -->/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  const section = (id) => {
    const from = html.indexOf(`<section id="${id}"`);
    assert.ok(from >= 0, `no #${id} section`);
    return html.slice(from, html.indexOf("</section>", from));
  };
  // The two plan lists, in page order: Free, then Odù Pro.
  const lists = [...section("pro").matchAll(/<ul class="plan[^"]*">[\s\S]*?<\/ul>/g)].map((m) => text(m[0]));
  assert.equal(lists.length, 2);
  const [freeList, proList] = lists;
  assert.match(proList, /An AI text-to-speech voice for Yorùbá/, "the Pro list does not name the voice");
  assert.doesNotMatch(freeList, /voice|audio|spoken|hear|listen/i, "the free list suggests free audio");

  const faq = text(section("questions"));
  assert.match(faq, /It is an AI text-to-speech voice made for Yorùbá/);
  assert.match(faq, /not a recording of a person/);
  assert.match(faq, /The voice comes with Odù Pro/);

  assert.doesNotMatch(visible, /every lesson word spoken aloud/, "the hero still implies free users hear every word");
  assert.doesNotMatch(visible, /native voice|native speaker|human voice/i, "the voice is text-to-speech; do not call it native");
  assert.match(visible, /With Odù Pro, an AI voice made for Yorùbá says each word aloud/);
});
