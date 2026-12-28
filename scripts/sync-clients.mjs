#!/usr/bin/env node
/**
 * Sync canonical skills/ -> .claude/skills, .codex/skills, .cursor/skills, .agents/skills
 * as plain files (no symlinks, safe on Windows/macOS/Linux).
 *
 * Usage:
 *   node scripts/sync-clients.mjs          # overwrite client mirrors from skills/
 *   node scripts/sync-clients.mjs --check  # exit 1 if any client mirror drifts
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CANONICAL = path.join(ROOT, "skills");
export const CLIENT_DIRS = [
  path.join(".claude", "skills"),
  path.join(".codex", "skills"),
  path.join(".cursor", "skills"),
  path.join(".agents", "skills"),
];

function walkFiles(baseDir, rel = "") {
  if (!fs.existsSync(baseDir)) return [];
  const entries = fs.readdirSync(path.join(baseDir, rel), { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const childRel = rel ? path.join(rel, entry.name) : entry.name;
    if (entry.isDirectory()) {
      files.push(...walkFiles(baseDir, childRel));
    } else if (entry.isFile()) {
      files.push(childRel);
    }
  }
  return files.sort();
}

export function checkOrSync({ check = false } = {}) {
  const canonicalFiles = walkFiles(CANONICAL);
  const drifts = [];

  for (const clientRel of CLIENT_DIRS) {
    const targetDir = path.join(ROOT, clientRel);
    const existing = walkFiles(targetDir);

    if (check) {
      for (const f of canonicalFiles) {
        const srcPath = path.join(CANONICAL, f);
        const dstPath = path.join(targetDir, f);
        if (!fs.existsSync(dstPath)) {
          drifts.push(`missing: ${path.join(clientRel, f)}`);
        } else if (!fs.readFileSync(srcPath).equals(fs.readFileSync(dstPath))) {
          drifts.push(`modified: ${path.join(clientRel, f)}`);
        }
      }
      for (const f of existing) {
        if (!canonicalFiles.includes(f)) {
          drifts.push(`extra: ${path.join(clientRel, f)}`);
        }
      }
    } else {
      fs.rmSync(targetDir, { recursive: true, force: true });
      for (const f of canonicalFiles) {
        const srcPath = path.join(CANONICAL, f);
        const dstPath = path.join(targetDir, f);
        fs.mkdirSync(path.dirname(dstPath), { recursive: true });
        fs.copyFileSync(srcPath, dstPath);
      }
    }
  }

  return { canonicalCount: canonicalFiles.length, drifts };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const check = process.argv.includes("--check");
  const { canonicalCount, drifts } = checkOrSync({ check });
  if (check) {
    if (drifts.length) {
      console.error(`Client skill mirrors out of sync (${drifts.length}):`);
      for (const d of drifts) console.error(`  - ${d}`);
      process.exit(1);
    }
    console.log(`OK: ${CLIENT_DIRS.length} client mirrors match ${canonicalCount} canonical skill files.`);
  } else {
    console.log(`Synced ${canonicalCount} canonical skill files to ${CLIENT_DIRS.length} client directories.`);
  }
}
