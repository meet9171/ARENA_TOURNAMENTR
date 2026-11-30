---
name: mcp-tools
description: Use when editing the ARENA LEAGUE Model Context Protocol server or its OpenCode MCP registration.
---

> Generated compatibility adapter. Canonical source: `.opencode/`. Do not edit directly.

# MCP Tools

- The server is read-only and must never execute SQL writes or modify repository files.
- Allowed tools list tournaments, generate fixtures in memory, calculate standings, check migration presence, and inspect project structure.
- Use the installed @modelcontextprotocol/sdk API with `registerTool` and zod input schemas.
- Keep stdio output clean; do not log from tool handlers.
- OpenCode 1.19.5 uses flat V1 `mcp` config with `command` as an array.
- Validate with `npm run mcp:check` and `npm run mcp:start`.
