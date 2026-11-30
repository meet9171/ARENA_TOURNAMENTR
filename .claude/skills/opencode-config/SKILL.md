---
name: opencode-config
description: Use ONLY when modifying ARENA LEAGUE OpenCode config, agents, commands, skills, plugins, or permissions.
---

> Generated compatibility adapter. Canonical source: `.opencode/`. Do not edit directly.

# OpenCode Config

- Installed OpenCode is 1.19.5 and uses V1 keys: `agent`, `plugin`, `permission`, and flat `mcp`.
- Public docs may show V2 keys such as agents, plugins, permissions, or mcp.servers; do not copy them into this project.
- Keep `$schema` in opencode.jsonc and validate with `opencode debug config`.
- Define substantial agents in `.opencode/agents/*.md` with frontmatter only; the body is the prompt.
- Define skills in `.opencode/skills/<name>/SKILL.md` with matching name and a trigger-rich description.
- After config changes, tell the user to quit and restart OpenCode before expecting the session to use them.
