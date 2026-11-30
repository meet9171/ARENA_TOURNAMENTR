---
name: benchmark-protocol
description: Use when preparing, running, or reporting OpenCode versus Claude compatibility benchmark results for ARENA LEAGUE.
---

> Generated compatibility adapter. Canonical source: `.opencode/`. Do not edit directly.

# Benchmark Protocol

- Compare identical repository, task, model, and parameters only.
- The canonical task is the duplicate-match fixture bug.
- Capture session IDs, `opencode export`, `opencode stats`, duration, tool calls, files inspected, test commands, and correctness.
- Store raw artifacts under scripts/benchmark/results with timestamps; never overwrite prior runs.
- If a run is unavailable, label the result unavailable and do not estimate values.
- Separate native OpenCode results from Claude compatibility results in all reports.
