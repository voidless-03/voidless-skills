import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { CLIENT_DIRS, checkOrSync } from "../scripts/sync-clients.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SKILLS_DIR = path.join(ROOT, "skills");

const EXPECTED_SKILLS = [
  "voidless-project-style-lock",
  "voidless-pixel-sprites",
  "voidless-monarch-free",
  "voidless-godot-pipeline",
  "voidless-3d-characters",
  "voidless-game-audio",
  "voidless-mcp-setup",
];

// Verified against Voidless origin/main @ 4171d2f7d (mcp-server/profiles.js, tools.js, free/index.js).
const FREE_TOOLS = new Set([
  "slice_sprite_sheet",
  "pack_sprite_sheet",
  "export_godot_spriteframes",
  "make_gif",
  "palette_swap",
  "add_outline",
  "sprite_death",
  "day_night_palettes",
  "liquid_tiles",
  "parallax_background",
  "wind_sway",
  "secondary_motion",
  "rotate_pixel_art",
  "extract_palette",
  "reduce_colors",
  "downscale_pixel_art",
  "generate_sound",
  "compose_music",
  "make_sprite_stack",
  "generate_stylized_3d",
  "generate_vfx",
]);

const STUDIO_TOOLS = new Set([
  "list_assets",
  "list_projects",
  "move_assets_to_project",
  "set_project_style",
  "get_asset",
  "get_image_data",
  "check_generation",
  "get_account_balance",
  "get_monarch_options",
  "get_animation_presets",
  "generate_image",
  "edit_image",
  "pixelate_image",
  "clean_up_sprite",
  "animate_sprite",
  "generate_animation_set",
  "flip_left_side",
  "match_palette",
  "resize_sprite",
  "rotate_sprite",
  "generate_sfx",
  "generate_music",
  "generate_3d_model",
  "upload_3d_model",
  "rig_3d_model",
  "animate_3d_model",
  "render_3d_sprites",
]);

const ALL_VERIFIED_TOOLS = new Set([...STUDIO_TOOLS, ...FREE_TOOLS]);
const PROFILES = ["all", "core", "pixel", "godot", "3d", "audio"];

const TOOL_NAME_PREFIX =
  /^(list|move|set|get|check|generate|edit|pixelate|clean_up|animate|flip|match|resize|rotate|slice|pack|palette|export|make|add|sprite|day_night|liquid|parallax|wind|secondary|extract|reduce|downscale|compose|upload|rig|render)_[a-z0-9_]+$/;

function readJson(rel) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, rel), "utf8"));
}

function parseFrontmatter(markdown) {
  const match = markdown.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  assert.ok(match, "SKILL.md must start with YAML frontmatter");
  const fm = {};
  for (const line of match[1].split("\n")) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim();
    fm[key] = val;
  }
  return { fm, body: match[2].trim() };
}

test("JSON manifests parse and declare all 7 skills and Voidless MCP endpoints", () => {
  const skillsSh = readJson("skills.sh.json");
  assert.equal(skillsSh.name, "voidless-skills");
  assert.equal(skillsSh.license, "Apache-2.0");
  assert.equal(skillsSh.mcp.url, "https://mcp.voidless.dev/mcp");
  assert.equal(skillsSh.mcp.freeUrl, "https://mcp.voidless.dev/free");
  assert.equal(skillsSh.skills.length, EXPECTED_SKILLS.length);
  assert.deepEqual(
    skillsSh.skills.map((s) => s.name).sort(),
    [...EXPECTED_SKILLS].sort(),
  );

  const claudePlugin = readJson(".claude-plugin/plugin.json");
  assert.equal(claudePlugin.license, "Apache-2.0");
  assert.equal(claudePlugin.skills, "./skills");

  const marketplace = readJson(".claude-plugin/marketplace.json");
  assert.equal(marketplace.name, "voidless-skills");
  assert.equal(marketplace.plugins[0].license, "Apache-2.0");
  assert.equal(marketplace.plugins[0].skills, "./skills");

  const cursorPlugin = readJson(".cursor-plugin/plugin.json");
  assert.equal(cursorPlugin.license, "Apache-2.0");
  assert.equal(cursorPlugin.skills, "./skills");

  const mcp = readJson(".mcp.json");
  assert.ok(mcp.mcpServers.voidless.url.startsWith("https://mcp.voidless.dev/mcp"));
  assert.equal(mcp.mcpServers["voidless-free"].url, "https://mcp.voidless.dev/free");
});

test("all 7 canonical SKILL.md files have valid YAML frontmatter and bodies", () => {
  const dirs = fs
    .readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();
  assert.deepEqual(dirs, [...EXPECTED_SKILLS].sort());

  for (const dir of dirs) {
    const raw = fs.readFileSync(path.join(SKILLS_DIR, dir, "SKILL.md"), "utf8");
    const { fm, body } = parseFrontmatter(raw);
    assert.equal(fm.name, dir, `${dir}: frontmatter name must match folder`);
    assert.ok(fm.description && fm.description.length >= 20, `${dir}: description must be descriptive`);
    assert.ok(body.length >= 200, `${dir}: body must contain substantive guidance`);
  }
});

test("client mirrors match canonical skills/ with real files (no symlinks)", () => {
  const { canonicalCount, drifts } = checkOrSync({ check: true });
  assert.equal(canonicalCount, EXPECTED_SKILLS.length);
  assert.deepEqual(drifts, [], `Detected client mirror drift: ${drifts.join(", ")}`);

  for (const clientRel of CLIENT_DIRS) {
    for (const skill of EXPECTED_SKILLS) {
      const targetDir = path.join(ROOT, clientRel, skill);
      const targetFile = path.join(targetDir, "SKILL.md");
      assert.equal(fs.lstatSync(targetDir).isSymbolicLink(), false, `${targetDir} must not be a symlink`);
      assert.equal(fs.lstatSync(targetFile).isSymbolicLink(), false, `${targetFile} must not be a symlink`);
      assert.equal(fs.lstatSync(targetFile).isFile(), true, `${targetFile} must be a regular file`);
    }
  }
});

test("documented Voidless MCP tool names, 21 free tools, and slim profiles are accurate", () => {
  const docs = [
    path.join(ROOT, "README.md"),
    ...EXPECTED_SKILLS.map((s) => path.join(SKILLS_DIR, s, "SKILL.md")),
  ];

  const unknownTools = [];
  for (const file of docs) {
    const content = fs.readFileSync(file, "utf8");
    for (const match of content.matchAll(/`([a-z0-9_]+)`/g)) {
      const token = match[1];
      if (!TOOL_NAME_PREFIX.test(token)) continue;
      // Ignore non-tool parameter/field tokens that share a prefix.
      if (["export_files", "add_project", "sprite_scale"].includes(token)) continue;
      if (!ALL_VERIFIED_TOOLS.has(token)) {
        unknownTools.push(`${path.relative(ROOT, file)}: ${token}`);
      }
    }
  }
  assert.deepEqual(unknownTools, [], `Unverified tool names found: ${unknownTools.join(", ")}`);

  assert.equal(FREE_TOOLS.size, 21);
  const monarchDoc = fs.readFileSync(path.join(SKILLS_DIR, "voidless-monarch-free", "SKILL.md"), "utf8");
  for (const tool of FREE_TOOLS) {
    assert.ok(monarchDoc.includes(`\`${tool}\``), `voidless-monarch-free missing free tool: ${tool}`);
  }

  for (const rel of ["README.md", "skills/voidless-mcp-setup/SKILL.md"]) {
    const text = fs.readFileSync(path.join(ROOT, rel), "utf8");
    for (const profile of PROFILES) {
      assert.ok(text.includes(`\`${profile}\``), `${rel} missing slim profile: ${profile}`);
    }
  }
});
