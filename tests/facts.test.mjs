// Every number the landing page states about the app, recounted from the app's
// own source. If the app gains a unit or a story, this fails until app/facts.ts
// (and so the page) is brought up to date. Skipped where the odu repo is absent.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  DAILY_QUESTIONS,
  GAME_COUNT,
  LETTER_COUNT,
  STORY_COUNT,
  STREAK_REMINDER_HOURS,
  UNIT_COUNT,
} from "../app/facts.ts";
import { CROSSWORD, GREETINGS_UNIT, PAIRS, ROAD_HOME, WORD_SEARCH } from "../app/yoruba.ts";

const root = join(import.meta.dirname, "..");
const odu = join(root, "..", "odu");
const indexPath = join(root, "out", "index.html");
const app = (path) => readFileSync(join(odu, path), "utf8").normalize("NFC");
const skipWithoutApp = (t) => (existsSync(odu) ? false : (t.skip("the odu repo is not on this machine"), true));

test("the course has the number of units the page says", (t) => {
  if (skipWithoutApp(t)) return;
  const specs = app("src/data/curriculum.ts").match(/const UNIT_SPECS[\s\S]*?\n\];/)[0];
  assert.equal(specs.match(/category: '/g).length, UNIT_COUNT);
});

test("the free unit is the first one, and it is the greetings unit", (t) => {
  if (skipWithoutApp(t)) return;
  assert.match(app("src/lib/access.ts"), /FREE_UNIT_ID = UNITS\[0\]\.id/);
  const first = app("src/data/curriculum.ts").match(/const UNIT_SPECS[^\n]*\n\s*\{[^\n]*/)[0];
  assert.ok(first.includes(`title: '${GREETINGS_UNIT}'`), "the first unit is no longer the greetings unit");
  assert.ok(first.includes("subtitle: 'Greetings'"));
});

test("the alphabet has the number of letters the page says", (t) => {
  if (skipWithoutApp(t)) return;
  assert.equal(app("src/data/alphabet.ts").match(/\{ letter: '/g).length, LETTER_COUNT);
});

test("the stories number what the page says", (t) => {
  if (skipWithoutApp(t)) return;
  assert.equal(app("src/data/stories.ts").match(/^\s+id: '/gm).length, STORY_COUNT);
});

test("the daily practice is the length the page says", (t) => {
  if (skipWithoutApp(t)) return;
  const size = app("src/data/daily.ts").match(/DAILY_SIZE = (\d+)/);
  assert.equal(Number(size[1]), DAILY_QUESTIONS);
});

test("the streak warnings go out at the hours the page says", (t) => {
  if (skipWithoutApp(t)) return;
  const source = app("src/lib/notifications.ts");
  const hours = [...source.matchAll(/nextAt\((\d+), practisedToday\)/g)].map((m) => Number(m[1]));
  assert.deepEqual(hours, STREAK_REMINDER_HOURS);
});

test("the Games tab has the games the page names", (t) => {
  if (skipWithoutApp(t)) return;
  const games = [ROAD_HOME, WORD_SEARCH, CROSSWORD, PAIRS];
  assert.equal(games.length, GAME_COUNT);
  const screen = app("src/screens/GamesScreen.tsx");
  for (const game of games) assert.ok(screen.includes(game), `${game} is not on the Games screen`);
});

test("the built page states those numbers", (t) => {
  if (!existsSync(indexPath)) return t.skip("run `npm run build` first");
  const text = readFileSync(indexPath, "utf8")
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<!-- -->/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ");
  for (const phrase of [
    `${UNIT_COUNT} units`,
    `${LETTER_COUNT} letters`,
    `other ${UNIT_COUNT - 1} units`,
    `all ${STORY_COUNT} stories`,
    `${DAILY_QUESTIONS} questions a day`,
    "5pm and again at 9pm",
    "four games",
  ]) {
    assert.ok(text.includes(phrase), `the page no longer says "${phrase}"`);
  }
});
