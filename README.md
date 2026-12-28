# voidless-skills

Apache-2.0 Agent Skills for **Voidless MCP** (`https://mcp.voidless.dev/mcp` and the zero-credit utility endpoint `https://mcp.voidless.dev/free`).

Seven focused `SKILL.md` playbooks teach coding agents how to lock project styles, generate clean pixel sprites and 8-way rotations, use 21 free Monarch tools, build rigged 3D characters, generate game audio, and export normalized Godot 4 `SpriteFrames` without bloating your agent's context window.

Mirrored automatically as plain files across every major agent layout: `skills/`, `.claude/skills/`, `.codex/skills/`, `.cursor/skills/`, and `.agents/skills/`.

## Quick Start

Connect Voidless MCP in **Claude Code** using a slim tool profile:

```bash
claude mcp add --transport http voidless "https://mcp.voidless.dev/mcp?profile=core"
```

Or connect the **free, zero-credit** procedural & pixel utility endpoint (no paid credits required):

```bash
claude mcp add --transport http voidless-free "https://mcp.voidless.dev/free"
```

Or run locally over stdio with `npx`:

```bash
npx -y voidless-mcp --profile pixel
```

Add the skills to your project by copying the matching client folder (`.claude/skills`, `.codex/skills`, `.cursor/skills`, or `.agents/skills`) into your repo, or referencing `skills.sh.json`.

## Slim MCP Profiles

Pass `?profile=<name>` on the URL, send header `X-Voidless-Profile: <name>`, pass `--profile <name>` to `voidless-mcp`, or set `VOIDLESS_MCP_PROFILE=<name>`.

| Profile | Tools | Best For |
| :--- | :---: | :--- |
| `all` (default) | Full catalog | General studio work when you want every tool enabled |
| `core` | 15 | Projects, Project Style Lock, image/edit/animate, SFX/music, and 3D generation |
| `pixel` | 14 | 2D pixel sprites, edits, pixelation, clean-up, 8-way rotations, animation, packing, palette swaps |
| `godot` | 14 | Sprites, animations, 3D models/rigs/sprite baking, packing, and Godot 4 `.tres` export |
| `3d` | 12 | 3D generation/upload, free auto-rigging, animation clips, 3D-to-2D sprite baking, sprite stacks |
| `audio` | 7 | Hosted SFX/music generation plus free procedural sound and music composition |

## Why Voidless Skills vs. Local CLI Sprite Loops?

| Dimension | `voidless-skills` + Voidless MCP | Local CLI sprite loops (e.g. `0x0funky/agent-sprite-forge`) |
| :--- | :--- | :--- |
| Typical time per move | Seconds per hosted MCP pass | 13–101 minutes per single move (65 min on their picked stack, per their README) |
| Quota impact | Dedicated asset credits + 21 free Monarch tools | Consumes interactive AI coding-plan quotas across multi-step CLI loops |
| Project style consistency | Built-in Project Style Lock (`all`, `linework`, `palette`) | Manual reference prompting per run |
| Free procedural utilities | 21 zero-credit Monarch MCP tools (VFX, SFX, music, packers, palettes, Godot `.tres`) | Requires local scripts / manual tooling |
| Engine export | Normalized Godot 4 `SpriteFrames` (`.tres` + `_scale.json`) and rigged `.glb` | Local post-processing scripts for Godot/Aseprite |

## Skill Catalog

| Skill | Profile | What It Teaches Agents |
| :--- | :---: | :--- |
| [`voidless-project-style-lock`](skills/voidless-project-style-lock/SKILL.md) | `core` | Organize projects, move assets, and pin `set_project_style` (`all`, `linework`, `palette`) |
| [`voidless-pixel-sprites`](skills/voidless-pixel-sprites/SKILL.md) | `pixel` | Base sprite generation, 8-way rotations, looping animation sets, clean-up, and sheet packing |
| [`voidless-monarch-free`](skills/voidless-monarch-free/SKILL.md) | `all` | All 21 free zero-credit Monarch procedural, pixel polish, VFX, audio, and export tools |
| [`voidless-godot-pipeline`](skills/voidless-godot-pipeline/SKILL.md) | `godot` | Normalized Godot 4 `.tres` `SpriteFrames`, world scale metadata, rigged `.glb`, and live sync |
| [`voidless-3d-characters`](skills/voidless-3d-characters/SKILL.md) | `3d` | Front T-pose 3D prompts, 0-credit auto-rigging, clip animation, and 3D-to-2D baking |
| [`voidless-game-audio`](skills/voidless-game-audio/SKILL.md) | `audio` | Hosted SFX/music generation plus free procedural audio tools |
| [`voidless-mcp-setup`](skills/voidless-mcp-setup/SKILL.md) | `core` | Multi-client config snippets and slim profile selection across Claude, Cursor, Codex, and more |

## Maintaining Client Mirrors

Edit files only under `skills/`, then run:

```bash
node scripts/sync-clients.mjs
node scripts/sync-clients.mjs --check
node --test tests/*.test.mjs
```

## License

Copyright 2026 Voidless. Licensed under the [Apache License 2.0](LICENSE).
