---
name: tournament-fixtures
description: Use when implementing or debugging ARENA LEAGUE bracket generation, byes, third-place matches, bracket resets, or deterministic fixture IDs in src/modules/tournament.
---

> Generated compatibility adapter. Canonical source: `.opencode/`. Do not edit directly.

# Tournament Fixtures

- Keep generators pure, deterministic, idempotent, and independent of persistence.
- Use `FixtureOptions.tournamentId` plus format, stage, round, and match order for stable IDs.
- Never use randomness, current time, or unordered object iteration for fixture order.
- Handle odd participant counts by giving top seeds byes and never creating empty pairings.
- Apply results only through `applyFixtureResult`; return errors instead of mutating on invalid input.
- Run `npx vitest run tests/unit/tournament-engine.test.ts` after engine changes.
