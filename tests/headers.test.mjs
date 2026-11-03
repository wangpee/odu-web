// Guards the security-headers fix of 3 Nov 2026 (CSO finding: odu.ax3media.net
// sent no X-Frame-Options, nosniff or Referrer-Policy). The site is static
// HTML, so Vercel adds the headers from vercel.json; the rule must match every
// path, not just *.html.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import assert from "node:assert/strict";

const { headers } = JSON.parse(readFileSync(join(import.meta.dirname, "..", "vercel.json"), "utf8"));

test("one rule covering every path carries the security headers", () => {
  const rule = headers.find((h) => h.source === "/(.*)");
  assert.ok(rule, "no catch-all header rule");
  const got = Object.fromEntries(rule.headers.map((h) => [h.key.toLowerCase(), h.value]));
  assert.equal(got["x-content-type-options"], "nosniff");
  assert.equal(got["x-frame-options"], "DENY");
  assert.equal(got["referrer-policy"], "strict-origin-when-cross-origin");
  assert.match(got["content-security-policy"], /frame-ancestors 'none'/);
  assert.match(got["content-security-policy"], /object-src 'none'/);
});
