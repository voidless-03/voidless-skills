---
name: voidless-monarch-free
description: Use all 21 free zero-credit Voidless Monarch procedural, pixel utility, VFX, audio, 3D, and Godot export tools on mcp.voidless.dev/free.
---

# Voidless Monarch (21 Free Zero-Credit Tools)

Use this skill when the user wants free placeholders, procedural pixel art or voxels, deterministic pixel post-processing, pixel VFX, procedural audio, or sprite-sheet packaging at **0 credits**.

## Connection

Connect directly to the zero-credit utility endpoint (no paid credits required):

```bash
claude mcp add --transport http voidless-free "https://mcp.voidless.dev/free"
```

When using the main server (`https://mcp.voidless.dev/mcp`), these tools remain free (0 credits) and procedural generation is available via `get_monarch_options` + `generate_image` with `model: "free"`.

## Procedural Generation (`model: "free"`)

1. Call `get_monarch_options` first to inspect valid kinds, palettes, sizes (`16`, `24`, `32`, `48`, `64`), styles, and character options.
2. Call `generate_image` with `model: "free"` and a `free` options object to generate deterministic, seed-driven pixel art or voxel 3D assets (0 credits):
   - Includes **16 hero 2D kits**, **28 UI icons**, items, characters, props, nature, and tiles.
   - Pass a fixed `seed` for reproducible variants.
   - Use `model: "free"` only when asked for free/procedural art or placeholders, not as a silent substitute for paid AI artwork.

## Complete Catalog of 21 Free MCP Tools

### VFX & Effects
- `generate_vfx`: procedural pixel-art VFX returning sheet PNG, GIF, `atlas.json`, `.aseprite.json`, Godot `vfx_frames.tres`, and editable `recipe.json`. Supports `prompt`, `recipe` (to tweak/re-render), `glow` (0-1), `split` (separate back/front halves for layering behind and in front of characters), and `save` (default `true`).
- `sprite_death`: turn a static sprite into animated death/dissolve/burst frames.
- `wind_sway`: generate subtle looping foliage, banner, or cape sway frames.
- `secondary_motion`: add follow-through motion to masked sprite parts.

### Environments & Palettes
- `day_night_palettes`: grade a sprite or scene across time-of-day lighting presets.
- `liquid_tiles`: procedural animated water, lava, or liquid tiles.
- `parallax_background`: layered scrolling pixel parallax backdrops.
- `palette_swap`: recolor sprites cleanly using preset or custom color mappings.
- `extract_palette`: extract dominant swatches (hex, JSON, `.gpl`, `.ase`, swatch PNG).
- `reduce_colors`: quantize images down to a strict pixel-art palette with optional dithering.
- `add_outline`: apply crisp inner or outer pixel outlines.

### Geometry, Rotation & Scaling
- `downscale_pixel_art`: nearest-neighbor and pixel-aware downscaling without blur.
- `rotate_pixel_art`: crisp pixel-art angle rotations and sweeps.
- `make_sprite_stack`: carve four-view images into a stacked pseudo-3D sprite stack.
- `generate_stylized_3d`: generate free base-free PBR and rigged GLB models.

### Sheets, GIFs & Godot Export
- `slice_sprite_sheet`: slice uniform or auto-detected sprite sheets into frames.
- `pack_sprite_sheet`: pack frames or sheets into a clean atlas PNG/WebP + metadata.
- `make_gif`: encode ordered frames into an animated GIF preview.
- `export_godot_spriteframes`: build Godot 4 `SpriteFrames` (`.tres`), packed sheet PNG/WebP, `<name>_scale.json`, and optional GDScript helper (does not save to library).

### Procedural Audio
- `generate_sound`: instant procedural WAV sound effects (up to 5s, 0 credits).
- `compose_music`: instant procedural WAV/MIDI music loops and stingers (0 credits).

## Guardrails

- Free tools that support `save` (`palette_swap`, `add_outline`, `pack_sprite_sheet`, `slice_sprite_sheet`, `make_gif`, etc.) only save to the user's library when `save: true`. `generate_vfx` saves by default (`save: false` skips saving). `export_godot_spriteframes` never saves to the library.
- Always pass `cdn.voidless.dev` URLs or library asset keys when chaining multiple tools so payloads stay fast and compact.
- Prefer `voidless-monarch-free` for prototyping, jam builds, VFX layers, palettes, and deterministic sheet tooling before spending credits.
