---
name: scorecard-stats
description: Use when implementing ARENA LEAGUE scorecards, per-game statistics, match results, or statistical leaderboards.
---

> Generated compatibility adapter. Canonical source: `.opencode/`. Do not edit directly.

# Scorecard Stats

- Statistics are defined by game in `GameStatisticDefinition` with key, label, value type, appliesTo, and required.
- Scorecard values are numeric records keyed by statistic definition key.
- Only verified results should feed public standings and leaderboards.
- Team statistics and player statistics must remain distinguishable through teamId or playerId.
- Validate required statistics before submitting a scorecard.
- Keep scorecard forms generic over the selected game's statistic definitions.
