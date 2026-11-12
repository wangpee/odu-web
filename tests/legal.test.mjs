// The privacy policy and the delete-account page are legal text the Play Store
// links to. The rebuild restyled them and swapped em dashes for other
// punctuation; it must not have changed a single word. This compares the words
// of each page, in order, with the last version before the rebuild (commit 5265f3a, live until 12 Nov 2026).
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import assert from "node:assert/strict";

const root = join(import.meta.dirname, "..");
const PAGES = ["app/privacy/page.tsx", "app/delete-account/page.tsx"];

function beforeRebuild(path) {
  try {
    return execFileSync("git", ["show", `5265f3a:${path}`], { cwd: root, encoding: "utf8", maxBuffer: 8 << 20 });
  } catch {
    return null;
  }
}

// The document body: everything inside <article> in that commit, inside <LegalShell>
// now. Tags, JSX expressions and punctuation are dropped; words are kept.
function words(source, open, close) {
  const start = source.indexOf(open);
  const end = source.lastIndexOf(close);
  assert.ok(start >= 0 && end > start, `could not find ${open} ... ${close}`);
  return source
    .slice(start + open.length, end)
    .replace(/\{`mailto:[^`]*`\}/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "and")
    .replace(/&apos;|’/g, "'")
    .replace(/[{}]/g, " ")
    .toLowerCase()
    .match(/[\p{L}\p{N}'@.]+/gu)
    .map((w) => w.replace(/^[.']+|[.']+$/g, ""))
    .filter(Boolean);
}

for (const path of PAGES) {
  test(`${path}: same words, same order, as before the rebuild`, (t) => {
    const before = beforeRebuild(path);
    if (before === null) return t.skip("commit 5265f3a is not in this checkout");
    const after = readFileSync(join(root, path), "utf8");
    const was = words(before, '<article className="doc">', "</article>");
    const is = words(after, "<LegalShell>", "</LegalShell>");
    assert.ok(was.length > 100, "the page before the rebuild looks empty");
    assert.deepEqual(is, was);
  });

  test(`${path}: no em dash, and the effective date is untouched`, () => {
    const source = readFileSync(join(root, path), "utf8");
    assert.doesNotMatch(source, /—/);
    if (path.includes("privacy")) assert.ok(source.includes("</b> 10 July 2026</span>"), "the effective date changed");
  });
}

test("the legal pages keep their URLs and use the shared footer", (t) => {
  const out = join(root, "out");
  if (!existsSync(out)) return t.skip("run `npm run build` first");
  for (const route of ["privacy", "delete-account"]) {
    const html = readFileSync(join(out, `${route}.html`), "utf8");
    assert.ok(html.includes("an<!-- --> <a") || html.includes(", an "), `${route}: footer wording`);
    assert.match(html, /AX3 Media<\/a>(<!-- -->)? ?(<!-- -->)?product\./, `${route} does not carry the shared footer`);
    assert.doesNotMatch(html, /Ax3 Media<\/a> project/, `${route} still has the old footer`);
  }
});
