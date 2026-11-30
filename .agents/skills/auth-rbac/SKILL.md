---
name: auth-rbac
description: Use when changing ARENA LEAGUE login, route guards, roles, permissions, or privacy boundaries.
---

> Generated compatibility adapter. Canonical source: `.opencode/`. Do not edit directly.

# Authentication and RBAC

- Roles are super_admin, tournament_admin, match_official, team_manager, player, and public.
- Local demo auth is for demonstration only; Supabase auth and RLS are authoritative in supabase mode.
- UI role checks improve experience but never replace server-side enforcement.
- Public pages must not display email, phone, audit logs, or private notes.
- Team managers may act only on their own teams; officials only on assigned matches.
- Preserve clear error messages for denied actions.
