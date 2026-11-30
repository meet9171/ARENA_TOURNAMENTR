---
name: supabase-rls
description: Use when editing ARENA LEAGUE Supabase migrations, RLS policies, RPC functions, or seed data under supabase/.
---

> Generated compatibility adapter. Canonical source: `.opencode/`. Do not edit directly.

# Supabase RLS

- Treat local demo data and Supabase data as separate execution paths with the same domain semantics.
- Enable RLS on every table and verify public read policies expose only public tournament data.
- Enforce privileged writes in SQL policies and security-definer RPCs, not only in the React UI.
- Officials may submit results only for assigned matches; only admins may verify or reject results.
- Keep seed data synthetic, credential-free, and idempotent with `on conflict`.
- Do not claim migrations ran unless Supabase CLI and Docker output proves it.
