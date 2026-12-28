---
name: voidless-3d-characters
description: Generate front-facing T-pose 3D GLB models, run free 0-credit auto-rigging, add animation clips, and bake multi-angle 2D sprite sheets via Voidless MCP.
---

# Voidless 3D Characters & 3D-to-2D Baking

Use this skill to generate textured `.glb` characters and props, rig them at zero credit cost, attach animations, and optionally render consistent multi-direction 2D sprite sheets directly from the 3D rig.

## Recommended MCP Profile

Connect with `?profile=3d` (12 tools):
`list_assets`, `get_asset`, `check_generation`, `get_account_balance`, `get_animation_presets`, `generate_3d_model`, `upload_3d_model`, `rig_3d_model`, `animate_3d_model`, `render_3d_sprites`, `generate_stylized_3d`, `make_sprite_stack`.

## Clean Character Workflow

1. **Optional free options:**
   - Call `generate_stylized_3d` for free base-free PBR and rigged GLB models.
   - Call `make_sprite_stack` to carve a four-view image into a sprite stack (free).
2. **Generate a textured GLB (`generate_3d_model`):**
   - Write clear **front-facing T-pose prompts** for humanoid characters (neutral standing pose, arms extended horizontally, legs slightly apart, clean silhouette, no ground pedestal, no held props blocking limbs).
   - Set `type: "character"` (auto-enforces T-pose for humanoids) or `type: "object"` for rigid props.
   - Set `bodyType`: `"humanoid"` or `"quadruped"` when generating characters.
   - Choose `style`: `"low-poly"` (default), `"blocky"`, `"claymation"`, `"origami"`, `"hand-painted"`, or `"toy"`.
   - Choose `mode`: `"game"` (game-ready mesh, 45 credits) or `"lq"` (fast draft, 5 credits).
   - Alternatively, pass `image_id` (and optional `source_file`) to build the 3D model from an existing Voidless 2D asset, or pass `upload_3d_model` (free, binary glTF 2.0 `.glb` <= 40 MB) to bring your own mesh.
3. **Auto-rig for free (`rig_3d_model`):**
   - Pass the 3D model asset `id`.
   - Auto-rigging is **0 credits (free)** and automatically fits a skeleton for humanoids, quadrupeds, winged creatures, arachnids, or a single body bone for rigid props.
4. **Animate (`animate_3d_model`):**
   - Call `get_animation_presets` first to see free clip names.
   - **Free preset:** pass `id` + `preset` (e.g., idle, walk, run, jump, attack).
   - **Free animation copy:** pass `id` + `from_id` + `from_animation` to retarget an existing clip from another rigged model.
   - **Custom text move (20 credits):** pass `id` + `prompt` + `duration` (`1` to `10` seconds). Confirm with the user before spending credits on custom motion prompts.
5. **Bake 2D sprite sheets (`render_3d_sprites`, free):**
   - Pass `id` and optional `animation` (omit for standing pose).
   - `directions`: `"eight"`, `"four"`, `"platformer"`, `"isometric"`, or `"front"`.
   - `size`: `32`, `48`, `64`, `96`, `128` (pixel art), or `256` / `512` (smooth).
   - `frames`: `2` to `32` frames per direction (default `16`).
   - `angle`: elevation in degrees (`0` for side view, `30` for isometric).
   - Ideal for guaranteeing mathematically consistent 8-direction frames before handing off to Godot or Unity.

## Guardrails

- Always confirm with the user before calling `generate_3d_model` (`game` = 45 cr, `lq` = 5 cr) or custom-prompt `animate_3d_model` (20 cr).
- Keep humanoid prompts front-facing and unobstructed in T-pose so automatic bone placement succeeds cleanly on the first run.
- Check `check_generation` when a 3D build returns a pending job ID instead of re-submitting a duplicate request.
- Use `upload_3d_model` with a public `url` when possible rather than giant base64 strings.
