---
name: voidless-mcp-setup
description: Configure Voidless MCP with slim tool profiles across Claude Code, Cursor, Codex, Windsurf, ChatGPT, and local stdio npx.
---

# Voidless MCP Setup & Slim Profiles

Use this skill when connecting Voidless MCP to a new editor or coding agent, switching to a slim tool profile to reduce context overhead, or troubleshooting tool visibility.

## Endpoints

- **Hosted Studio + Free MCP:** `https://mcp.voidless.dev/mcp`
- **Free Zero-Credit Utility MCP (no paid credits needed):** `https://mcp.voidless.dev/free`
- **Local stdio package:** `npx -y voidless-mcp`

## Slim Tool Profiles

Selecting a slim profile keeps the agent's context window focused on only the tools relevant to your current workflow.

Pass the profile in any of four ways:
1. Query parameter: `?profile=<name>` on `https://mcp.voidless.dev/mcp?profile=pixel`
2. HTTP header: `X-Voidless-Profile: <name>`
3. CLI flag (stdio): `npx -y voidless-mcp --profile pixel`
4. Environment variable (stdio): `VOIDLESS_MCP_PROFILE=pixel`

| Profile | Tool Count | Included Tools |
| :--- | :---: | :--- |
| `all` (default) | Full catalog | Every studio + free utility tool enabled (`full` is an alias for `all`) |
| `core` | 15 | `list_assets`, `list_projects`, `move_assets_to_project`, `set_project_style`, `get_asset`, `get_image_data`, `check_generation`, `get_account_balance`, `get_monarch_options`, `generate_image`, `edit_image`, `animate_sprite`, `generate_sfx`, `generate_music`, `generate_3d_model` |
| `pixel` | 14 | `list_assets`, `get_asset`, `get_image_data`, `check_generation`, `get_monarch_options`, `generate_image`, `edit_image`, `pixelate_image`, `clean_up_sprite`, `animate_sprite`, `rotate_sprite`, `slice_sprite_sheet`, `pack_sprite_sheet`, `palette_swap` |
| `godot` | 14 | `list_assets`, `get_asset`, `get_image_data`, `check_generation`, `get_account_balance`, `generate_image`, `animate_sprite`, `rotate_sprite`, `generate_3d_model`, `rig_3d_model`, `animate_3d_model`, `render_3d_sprites`, `pack_sprite_sheet`, `export_godot_spriteframes` |
| `3d` | 12 | `list_assets`, `get_asset`, `check_generation`, `get_account_balance`, `get_animation_presets`, `generate_3d_model`, `upload_3d_model`, `rig_3d_model`, `animate_3d_model`, `render_3d_sprites`, `generate_stylized_3d`, `make_sprite_stack` |
| `audio` | 7 | `list_assets`, `get_asset`, `get_account_balance`, `generate_sfx`, `generate_music`, `generate_sound`, `compose_music` |

## Client Setup Snippets

### Claude Code (HTTP)

```bash
claude mcp add --transport http voidless "https://mcp.voidless.dev/mcp?profile=core"
```

Free-only utility endpoint:

```bash
claude mcp add --transport http voidless-free "https://mcp.voidless.dev/free"
```

### Cursor (`.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "voidless": {
      "url": "https://mcp.voidless.dev/mcp?profile=pixel"
    },
    "voidless-free": {
      "url": "https://mcp.voidless.dev/free"
    }
  }
}
```

### OpenAI Codex CLI (`~/.codex/config.toml`)

```toml
[mcp_servers.voidless]
url = "https://mcp.voidless.dev/mcp?profile=core"

[mcp_servers.voidless_free]
url = "https://mcp.voidless.dev/free"
```

### Windsurf (`mcp_config.json`)

```json
{
  "mcpServers": {
    "voidless": {
      "serverUrl": "https://mcp.voidless.dev/mcp?profile=core"
    }
  }
}
```

### ChatGPT (Connectors / Apps)

Add a custom HTTP MCP connector pointing to `https://mcp.voidless.dev/mcp` (or `?profile=core`) and complete OAuth sign-in when prompted.

### Local Stdio (`npx`)

```bash
npx -y voidless-mcp --profile pixel
```

Or pass `VOIDLESS_MCP_PROFILE=godot` in your MCP client's `env` block. Stdio mode forwards free tools to the hosted server using your configured API key and supports `out_dir` on `export_godot_spriteframes` for writing `.tres` and sheet files directly to disk.

## Troubleshooting

- If an agent reports a missing tool (for example `generate_animation_set` or `generate_vfx`), check which `?profile=` is configured and switch to `?profile=all` (or add `voidless-free` at `https://mcp.voidless.dev/free`).
- Passing an unrecognized profile name returns `invalid_profile` with the exact list of `valid_profiles`.
- Avoid enabling every tool simultaneously when doing a focused pixel or audio task; slim profiles keep prompts faster and cheaper.
