import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function trackedFiles() {
  const out = execFileSync("git", ["ls-files", "-z"], { cwd: ROOT, encoding: "utf8" });
  return out.split("\0").filter(Boolean);
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const FORBIDDEN_FILENAME_PATTERNS = [
  /(^|\/)\.env(\..*)?$/i,
  /\.pem$/i,
  /\.key$/i,
  /wireguard/i,
  /cookie/i,
  /(^|\/)id_rsa/i,
  /(^|\/)id_ed25519/i,
];

// Built with character classes so this test file never self-matches.
const SECRET_AND_PATH_PATTERNS = [
  { label: "live secret key", re: new RegExp("sk[_]live[_]") },
  { label: "test secret key", re: new RegExp("sk[_]test[_]") },
  { label: "webhook secret", re: new RegExp("whsec[_]") },
  { label: "api token", re: new RegExp("void[_][A-Za-z0-9]{10,}") },
  { label: "cloud access key", re: new RegExp("AKIA[0-9A-Z]{16}") },
  { label: "private key header", re: new RegExp("BEGIN .*PRIVATE [K]EY") },
  { label: "host root path", re: new RegExp("[/]root[/]", "i") },
];

test("no forbidden secret or credential filenames are tracked", () => {
  const hits = [];
  for (const file of trackedFiles()) {
    for (const pattern of FORBIDDEN_FILENAME_PATTERNS) {
      if (pattern.test(file)) hits.push(`${file} (${pattern})`);
    }
  }
  assert.deepEqual(hits, [], `Forbidden tracked files: ${hits.join(", ")}`);
});

test("no generic secrets or absolute host paths appear in tracked files", () => {
  const hits = [];
  for (const file of trackedFiles()) {
    const content = fs.readFileSync(path.join(ROOT, file), "utf8");
    for (const { label, re } of SECRET_AND_PATH_PATTERNS) {
      if (re.test(content)) hits.push(`${file}: ${label}`);
    }
  }
  assert.deepEqual(hits, [], `Secret/path hits: ${hits.join(", ")}`);
});

test("optional runtime HYGIENE_EXTRA_DENYLIST terms do not appear in any tracked file", () => {
  const raw = process.env.HYGIENE_EXTRA_DENYLIST || "";
  const terms = raw
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  if (terms.length === 0) return;

  const hits = [];
  for (const file of trackedFiles()) {
    const content = fs.readFileSync(path.join(ROOT, file), "utf8");
    for (const term of terms) {
      const re = new RegExp(escapeRegex(term), "i");
      if (re.test(content)) hits.push(`${file}: <denylist term>`);
    }
  }
  assert.deepEqual(hits, [], `Extra denylist matched in: ${hits.join(", ")}`);
});
