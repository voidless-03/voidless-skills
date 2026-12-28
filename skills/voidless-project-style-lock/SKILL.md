---
name: voidless-project-style-lock
description: Organize Voidless game assets into projects and lock visual style (all, linework, or palette) across every generation using set_project_style.
---

# Voidless Project Style Lock

Use this skill whenever a game project needs consistent art direction across multiple characters, props, tiles, or UI assets without training custom LoRA models.

## Recommended MCP Profile

Connect with `?profile=core` (15 tools), or `?profile=all` for the full studio catalog.

## Core Tools

- `list_projects`: list the user's projects and retrieve `project_id` values.
- `move_assets_to_project`: organize existing assets across projects (max 500 per call). Parameters: `project_id`, `asset_ids` or `tag`, `mode` (`"move"`, `"add"`, or `"remove"`), optional `from_project_id`. Free.
- `set_project_style`: pin or clear a style lock on a project (free).
  - `project_id` (required): target project ID.
  - `style_id` or `style_asset_id`: mutually exclusive reference source (saved style ID or image asset ID). Do not pass both.
  - `style_mode`: `"all"` (default), `"linework"`, or `"palette"`.
  - `style_strength`: `"subtle"`, `"balanced"` (default), or `"strict"`.
  - `palette`: optional named palette preset.
  - `clear`: set `true` to remove the lock.
- `list_assets`: pass `project_id` to inspect only assets inside that project.
- `generate_image`: pass `project_id` so new assets inherit the project's active style lock and save straight into the project.

## Recommended Workflow

1. Call `list_projects` and confirm which `project_id` belongs to the game.
2. Call `list_assets` with that `project_id` to inspect existing art and pick a flagship reference asset ID (or saved `style_id`).
3. If useful art already exists outside the project, call `move_assets_to_project` with `mode: "add"` or `mode: "move"` (`asset_ids` or `tag`).
4. Call `set_project_style` with `project_id`, either `style_asset_id` or `style_id`, `style_mode`, and `style_strength`:
   - Start with `style_mode: "all"` and `style_strength: "balanced"` for a cohesive cast of sprites and props.
   - Use `style_mode: "linework"` when keeping outline weight and shading style while letting colors vary by biome or faction.
   - Use `style_mode: "palette"` when matching strict color ramps while allowing varied forms.
   - Use `style_strength: "strict"` for tightly unified pixel-art sets.
5. Call `generate_image` with `project_id` set on every request.
6. Respect prompt limits: keep `prompt` within 600 characters (up to 1000 only for 2048 or `"4k"` artwork asset sheets) and `avoid` within 240 characters.
7. Reference returned full-size CDN URLs (`cdn.voidless.dev/...`) directly in downstream tools or downloads rather than passing large base64 payloads.

## Notes & Guardrails

- `set_project_style` and `move_assets_to_project` are free (0 credits).
- Style locking applies to future generations that pass `project_id` (and can be overridden per call or cleared with `clear: true`).
- Confirm before regenerating paid assets or changing a locked reference image for an active production set.
- Keep `style_id` and `style_asset_id` mutually exclusive to avoid validation errors.
