---
name: claude-compat
description: Use when syncing or auditing generated Claude Code compatibility files under .claude and .agents.
---

> Generated compatibility adapter. Canonical source: `.opencode/`. Do not edit directly.

# Claude Compatibility

- OpenCode files are canonical; Claude Code files are generated adapters.
- Run `npm run sync:agents` after adding or changing canonical agents or skills.
- Never claim Claude Code runtime compatibility unless `claude` command output proves it.
- Keep generated files clearly labeled as compatibility artifacts.
- Preserve the same role rules, security constraints, and synthetic-data-only policy.
- Do not introduce Claude-only runtime dependencies into the web application.
