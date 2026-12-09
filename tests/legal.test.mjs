// The privacy policy and the delete-account page are legal text the Play Store
// links to. The rebuild restyled them and swapped em dashes for other
// punctuation; it must not have changed a single word. This compares the words
// of each page, in order, with its last approved version: the delete-account page
// with the version before the rebuild (commit 5265f3a, live until 12 Nov 2026), the
// privacy policy with the support-and-push update Peejay approved on 9 Dec 2026
// (commit 2f7fc5a). A deliberate wording change moves the baseline to its own commit.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import assert from "node:assert/strict";

const root = join(import.meta.dirname, "..");
const BASELINE = {
  "app/privacy/page.tsx": { commit: "2f7fc5a", open: "<LegalShell>", close: "</LegalShell>" },
  "app/delete-account/page.tsx": { commit: "5265f3a", open: '<article className="doc">', close: "</article>" },
};
const PAGES = Object.keys(BASELINE);

function beforeRebuild(path) {
  try {
    return execFileSync("git", ["show", `${BASELINE[path].commit}:${path}`], { cwd: root, encoding: "utf8", maxBuffer: 8 << 20 });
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
  test(`${path}: same words, same order, as the approved version`, (t) => {
    const { commit, open, close } = BASELINE[path];
    const before = beforeRebuild(path);
    if (before === null) return t.skip(`commit ${commit} is not in this checkout`);
    const after = readFileSync(join(root, path), "utf8");
    const was = words(before, open, close);
    const is = words(after, "<LegalShell>", "</LegalShell>");
    assert.ok(was.length > 100, "the page before the rebuild looks empty");
    assert.deepEqual(is, was);
  });

  test(`${path}: no em dash, and the effective date is untouched`, () => {
    const source = readFileSync(join(root, path), "utf8");
    assert.doesNotMatch(source, /—/);
    if (path.includes("privacy")) assert.ok(source.includes("</b> 9 December 2026</span>"), "the effective date changed");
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
