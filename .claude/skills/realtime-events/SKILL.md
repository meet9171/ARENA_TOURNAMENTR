---
name: realtime-events
description: Use when wiring Supabase realtime subscriptions, local adapter change notifications, or live tournament updates in ARENA LEAGUE.
---

> Generated compatibility adapter. Canonical source: `.opencode/`. Do not edit directly.

# Realtime Events

- Local mode uses adapter listeners to notify React context after mutations.
- Supabase mode uses one postgres_changes channel and refetches a full snapshot on change.
- Realtime updates must never bypass role-aware data access.
- Do not mutate bracket slots from subscription callbacks; apply results through the adapter engine path.
- Keep subscriptions cleaned up on unmount to avoid duplicate listeners.
- Label realtime as disabled unless VITE_ENABLE_REALTIME is set and the backend is configured.
