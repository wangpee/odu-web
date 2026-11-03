// Guards the Next.js security upgrade of 3 Nov 2026: the image-optimiser RCEs
// (GHSA-2xp9-vwfh-vxw4, GHSA-2464-fhr4-w9xw), 'use cache' (GHSA-673q-mjm6-r5xr),
// next/og (GHSA-vcvr-r3jv-pc5j) and the Windows-host RCE (GHSA-p293-qw3h-jr36).
// Run with `npm test`. Needs the npm registry for the audit check; if it can't be
// reached the test fails rather than passing silently.
import { execFile } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import assert from "node:assert/strict";
import { promisify } from "node:util";

const run = promisify(execFile);
const root = join(import.meta.dirname, "..");
// Run npm's own CLI through this node binary: no shell, and no reliance on npm
// being on PATH (it isn't on the studio machine).
const npmCli =
  process.env.npm_execpath ??
  join(dirname(process.execPath), "node_modules/npm/bin/npm-cli.js");

// First release on each major line outside every advisory range open on 3 Nov 2026.
const SAFE_NEXT = { 15: [15, 5, 28], 16: [16, 4, 4] };

function parse(version) {
  return version.split("-")[0].split(".").map(Number);
}

function atLeast(version, floor) {
  const v = parse(version);
  for (let i = 0; i < floor.length; i++) {
    if (v[i] !== floor[i]) return v[i] > floor[i];
  }
  return true;
}

// npm exits non-zero when it finds advisories, so read stdout either way.
async function npmJson(args) {
  try {
    const { stdout } = await run(process.execPath, [npmCli, ...args], {
      cwd: root,
      maxBuffer: 32 << 20,
    });
    return JSON.parse(stdout);
  } catch (err) {
    if (err.stdout) return JSON.parse(err.stdout);
    throw err;
  }
}

test("package.json pins next to an exact version", () => {
  // A caret range is how a repo drifts: the lockfile holds an old release while
  // package.json looks current.
  const { dependencies } = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
  assert.match(dependencies.next, /^\d+\.\d+\.\d+$/, `next is pinned as "${dependencies.next}"`);
});

test("installed next is at or above the patched release for its major line", () => {
  // Read what is actually installed, not package.json, so a stale lockfile or an
  // un-run install cannot pass this check.
  const { version } = JSON.parse(
    readFileSync(join(root, "node_modules/next/package.json"), "utf8"),
  );
  const floor = SAFE_NEXT[parse(version)[0]];
  assert.ok(floor, `next ${version} is on a major line with no patched release here`);
  assert.ok(
    atLeast(version, floor),
    `next ${version} is inside the advisory range; need >= ${floor.join(".")}`,
  );
});

test("npm audit of production dependencies has no next advisory", async () => {
  let report;
  let lastError;
  for (let attempt = 1; attempt <= 3 && !report; attempt++) {
    try {
      report = await npmJson(["audit", "--omit=dev", "--json"]);
      if (report.error) throw new Error(report.error.summary ?? "npm audit failed");
    } catch (err) {
      report = undefined;
      lastError = err;
    }
  }
  assert.ok(report, `npm audit could not run: ${lastError?.message}`);
  assert.equal(report.vulnerabilities?.next, undefined, "next still has an open advisory");
});

test("exactly one sharp version is installed", async () => {
  // Two sharp copies share one native libvips and break image work with a
  // "colourspace" error, so the app's sharp must match the one Next depends on.
  const tree = await npmJson(["ls", "sharp", "--all", "--json"]);
  const versions = new Set();
  (function walk(deps = {}) {
    for (const [name, info] of Object.entries(deps)) {
      if (name === "sharp" && info.version) versions.add(info.version);
      walk(info.dependencies);
    }
  })(tree.dependencies);
  assert.ok(versions.size <= 1, `sharp versions installed: ${[...versions].join(", ")}`);
});
