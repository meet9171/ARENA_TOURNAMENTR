---
name: tournament-domain
description: Use when modeling ARENA LEAGUE tournaments, registrations, teams, players, matches, or format rules in src/types or src/data.
---

> Generated compatibility adapter. Canonical source: `.opencode/`. Do not edit directly.

# Tournament Domain

- Domain types live in `src/types/domain.ts`; tournament-specific fixture types live in `src/modules/tournament`.
- Four formats are fixed: single elimination, double elimination, round robin, group stage knockout.
- Tournament state transitions are draft, registration, active, completed, and cancelled.
- Registration approval must respect min and max team or player limits.
- Use synthetic names and `@example.com` identities only.
- Do not expose private player fields on public pages.
