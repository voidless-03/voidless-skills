---
name: voidless-godot-pipeline
description: Export normalized Godot 4 SpriteFrames (.tres), world scale metadata (_scale.json), GDScript helpers (_world.gd), and rigged GLB models using Voidless MCP.
---

# Voidless Godot 4 Export & Live Sync Pipeline

Use this skill when exporting 2D animations, sprite sheets, VFX, or rigged 3D characters from Voidless into a Godot 4 project (tested on Godot 4.8).

## Recommended MCP Profile

Connect with `?profile=godot` (14 tools):
`list_assets`, `get_asset`, `get_image_data`, `check_generation`, `get_account_balance`, `generate_image`, `animate_sprite`, `rotate_sprite`, `generate_3d_model`, `rig_3d_model`, `animate_3d_model`, `render_3d_sprites`, `pack_sprite_sheet`, `export_godot_spriteframes`.

## 2D SpriteFrames Export (`export_godot_spriteframes`, Free)

When passing a Voidless `asset_id` alone, `export_godot_spriteframes` exports **all clips normalized to one shared `px/unit` scale and feet anchor** so idle, walk, jump, and attack never jump in size or float off the floor.

### Key Parameters
- `asset_id`: Voidless library asset ID (preferred for multi-clip normalization).
- `frames` or `sheet` (`sheet_columns`, `sheet_rows`): alternative inputs for raw frames or an existing sheet.
- `animations`: optional explicit array (`name`, `frames` or `first`/`last`, `frame_id`, `image_index`, `sprite_scale`, `feet`, `fps`, `loop`).
- `name`: base filename (default `"sheet"`).
- `folder`: Godot resource path prefix (default `"res://"`).
- `unit_px`: target screen pixels per world unit (default `64`).
- `display_height`: target in-game height in pixels (for `asset_id` exports, with `supersample` default `2`).
- `even_out`: `true` (default) bakes uniform scale and feet offsets into the sheet; `false` emits a companion GDScript helper (`<name>_world.gd`) to apply per-clip offsets in code.
- `format`: `"png"` (default) or `"webp"`.
- `max_sheet`: max sheet dimension in pixels (default `4096`).
- `out_dir`: optional absolute local folder path when running via stdio MCP so large `.tres` and PNG files write straight to disk instead of blowing up chat context.

### Generated Outputs
- `<name>.png` (or `.webp`): packed atlas sheet.
- `<name>.tres`: Godot 4 `SpriteFrames` resource ready for `AnimatedSprite2D` / `AnimatedSprite3D`.
- `<name>_scale.json`: normalized `node_scale`, feet offsets, and per-clip dimensions.
- `<name>_world.gd` (when `even_out: false`): helper script applying per-animation scale/offset metadata cleanly.

## 3D Rigged GLB to Godot 4

1. Generate (`generate_3d_model`, `type: "character"`, T-pose) or inspect an existing asset with `get_asset`.
2. Call `rig_3d_model` (free, 0 credits) to attach a skeleton (humanoid, quadruped, winged, arachnid, or rigid prop).
3. Call `animate_3d_model` with a free `preset` (idle, walk, run, jump, attack, etc.) or custom prompt.
4. Download the rigged + animated `.glb` files straight into your Godot `res://assets/` directory, or bake multi-direction 2D sheets via `render_3d_sprites` (`directions: "eight" | "four" | "platformer" | "isometric" | "front"`, `size: 32..512`, `frames: 2..32`, `angle: 0 | 30`).

## Pixel VFX in Godot 4

With `generate_vfx` (available on `/free` or `?profile=all`), each effect returns `vfx_frames.tres` plus optional `split: true` (`_back.png` drawn behind the character and `_front.png` drawn in front of it, sharing exact timing and pivot).

## Godot 4 Live Sync Plugin (`voidless-godot-sync`)

For teams iterating inside Godot 4 (tested on Godot 4.8), install the companion `voidless-godot-sync` editor plugin in `addons/` to browse your Voidless library, pull updated `.tres` SpriteFrames, sheets, audio, and rigged `.glb` files directly into `res://`, and keep asset imports aligned without manual downloads.

## Guardrails

- Always set `folder` to the exact `res://...` subfolder where you place `<name>.png` so texture paths inside `<name>.tres` resolve immediately in Godot.
- For large multi-clip exports on stdio MCP, pass `out_dir` instead of letting huge `.tres` text inline into the conversation.
- Set `texture_filter = Nearest` on pixel-art `AnimatedSprite2D` nodes (or project defaults) for razor-sharp pixels.
