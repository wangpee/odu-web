// Guards the security headers. The site is static HTML, so Vercel adds them
// from vercel.json; the rule must match every path, not just *.html.
// (CSO finding of 3 Nov 2026: odu.ax3media.net sent no X-Frame-Options, nosniff
// or Referrer-Policy. The full Content-Security-Policy came with the rebuild.)
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import assert from "node:assert/strict";

const root = join(import.meta.dirname, "..");
const { headers } = JSON.parse(readFileSync(join(root, "vercel.json"), "utf8"));
const rule = headers.find((h) => h.source === "/(.*)");
const got = Object.fromEntries((rule?.headers ?? []).map((h) => [h.key.toLowerCase(), h.value]));
const csp = Object.fromEntries(
  (got["content-security-policy"] ?? "").split(";").map((part) => {
    const [name, ...values] = part.trim().split(/\s+/);
    return [name, values];
  }),
);

test("one rule covering every path carries the security headers", () => {
  assert.ok(rule, "no catch-all header rule");
  assert.equal(got["x-content-type-options"], "nosniff");
  assert.equal(got["x-frame-options"], "DENY");
  assert.equal(got["referrer-policy"], "strict-origin-when-cross-origin");
  assert.match(got["content-security-policy"], /frame-ancestors 'none'/);
  assert.match(got["content-security-policy"], /object-src 'none'/);
});

test("the content security policy allows this site and nothing else", () => {
  assert.deepEqual(csp["default-src"], ["'self'"]);
  assert.deepEqual(csp["font-src"], ["'self'"]);
  assert.deepEqual(csp["media-src"], ["'self'"]);
  assert.deepEqual(csp["connect-src"], ["'self'"]);
  assert.deepEqual(csp["img-src"], ["'self'", "data:"]);
  assert.deepEqual(csp["base-uri"], ["'self'"]);
  assert.deepEqual(csp["form-action"], ["'none'"]);
  assert.deepEqual(csp["frame-ancestors"], ["'none'"]);
  assert.deepEqual(csp["object-src"], ["'none'"]);
  // Next's static export boots from inline scripts whose content changes with
  // every build, so they cannot be pinned by hash in a committed file. Inline is
  // allowed; eval and every other origin are not.
  assert.deepEqual(csp["script-src"], ["'self'", "'unsafe-inline'"]);
  assert.deepEqual(csp["style-src"], ["'self'", "'unsafe-inline'"]);
  const policy = got["content-security-policy"];
  assert.doesNotMatch(policy, /unsafe-eval/);
  assert.doesNotMatch(policy, /https?:|\*/, "the policy names another origin or a wildcard");
});

test("the built pages load nothing from another origin", (t) => {
  const out = join(root, "out");
  if (!existsSync(out)) return t.skip("run `npm run build` first");
  for (const file of readdirSync(out).filter((f) => f.endsWith(".html"))) {
    const html = readFileSync(join(out, file), "utf8");
    // Anything fetched: scripts, styles, images, fonts, media, frames.
    const fetched = [...html.matchAll(/<(?:script|img|iframe|audio|video|source)[^>]+src="([^"]+)"|<link[^>]+rel="(?:stylesheet|preload|icon|apple-touch-icon)"[^>]*href="([^"]+)"/g)]
      .map((m) => m[1] ?? m[2]);
    for (const url of fetched) {
      assert.ok(url.startsWith("/") && !url.startsWith("//"), `${file} loads ${url} from another origin`);
    }
  }
});

test("nothing that looks like a secret is in the built site", (t) => {
  const out = join(root, "out");
  if (!existsSync(out)) return t.skip("run `npm run build` first");
  const files = readdirSync(out, { recursive: true }).filter((f) => /\.(html|js|css|txt|json|xml)$/.test(f));
  const SECRET = /SPITCH|service_role|sk_live|sk-[A-Za-z0-9]{20,}|eyJhbGciOi[A-Za-z0-9_-]{20,}|-----BEGIN [A-Z ]*PRIVATE KEY|AKIA[0-9A-Z]{16}/;
  for (const file of files) {
    const found = readFileSync(join(out, file), "utf8").match(SECRET);
    assert.equal(found, null, `out/${file} contains something key-like: ${found?.[0].slice(0, 12)}`);
  }
});
