---
name: voidless-game-audio
description: Generate game sound effects and looping background music with Voidless MCP using hosted audio generation or zero-credit procedural tools.
---

# Voidless Game Audio (SFX & Music)

Use this skill to create sound effects, UI feedback clicks, ambient beds, stingers, and looping music tracks for games.

## Recommended MCP Profile

Connect with `?profile=audio` (7 tools):
`list_assets`, `get_asset`, `get_account_balance`, `generate_sfx`, `generate_music`, `generate_sound`, `compose_music`.

## Choosing Free Procedural vs. Hosted Audio

| Need | Tool | Cost | Output |
| :--- | :--- | :--- | :--- |
| Fast retro/procedural SFX (jumps, coins, hits, UI clicks, footsteps) | `generate_sound` | **0 credits (free)** | Instant WAV SFX (up to 5s) |
| Instant chiptune/procedural loops & stingers | `compose_music` | **0 credits (free)** | Instant WAV/MIDI loop or stinger |
| Cinematic / organic 1s sound effect | `generate_sfx` | 1 credit | MP3 saved to library |
| Full 30-120s instrumental music track | `generate_music` | 2 credits | MP3 saved to library |

## Workflow

1. **Check budget or existing library:** Call `list_assets` (with `type` filter) or `get_account_balance` if running paid audio passes.
2. **Start with free procedural tools when suitable:**
   - Call `generate_sound` for crisp, tweakable game SFX (up to 5s WAV, zero credits).
   - Call `compose_music` for quick looping gameplay themes or victory/defeat stingers (WAV/MIDI, zero credits).
3. **Use hosted generation for rich/organic audio (confirm cost first):**
   - `generate_sfx`: describe one distinct sound clearly in `prompt` (optional `project_id`). Avoid chaining unrelated events into one 1s clip.
   - `generate_music`: pass:
     - `prompt` (10-300 chars): genre, mood, key instruments, and gameplay context (e.g., `"cozy pixel tavern loop, lute and soft flute, warm acoustic ambience"`).
     - `duration`: `30` to `120` seconds (default `60`).
     - `bpm`: `80` to `200` (default `100`).
     - `keyScale`: musical key and scale (e.g., `"C major"`, `"A minor"`).
     - `project_id`: optional project ID to keep soundtrack assets grouped with the game.
4. **Organize & deliver:** Use `get_asset` to retrieve direct download URLs for placing `.wav` or `.mp3` files into your game engine's audio folder (and keep SFX as non-looping one-shots vs. looping music tracks).

## Guardrails

- Prefer `generate_sound` and `compose_music` for rapid prototyping and retro game feel before spending credits.
- Always pass `project_id` on hosted `generate_sfx` and `generate_music` calls when working inside a game project.
- Keep `generate_sfx` prompts focused on a single clean event (avoid "sword clash followed by dragon roar and crowd cheer").
