---
name: unreal-integration
description: Use when working on the optional Unreal Engine 5.9 ARENA LEAGUE companion plugin under unreal-extension.
---

> Generated compatibility adapter. Canonical source: `.opencode/`. Do not edit directly.

# Unreal Integration

- The Unreal extension is optional and separate from the React web application.
- Target Unreal Engine 5.9 and keep the module self-contained under unreal-extension/Source/ArenaLeague.
- Use a local HTTP or MCP-style bridge only for read-only tournament data.
- Never embed production credentials in plugin settings or sample config.
- Provide editor commands for opening tournament dashboards and viewing public brackets.
- Document that engine compilation was not claimed unless Unreal build output proves it.
