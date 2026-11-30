---
name: react-admin
description: Use when building ARENA LEAGUE admin console routes, forms, tables, modals, and role-gated management pages under src/pages/admin.
---

> Generated compatibility adapter. Canonical source: `.opencode/`. Do not edit directly.

# React Admin

- Use the shared `useArena()` context for data, user, adapter, and refresh.
- Use shared components from `src/components/ui` before creating new primitives.
- After every adapter mutation, call `refresh()` and show explicit success or error state.
- Use strict TypeScript local state; avoid `any` and untyped event handlers.
- Route guards must be paired with server-side authorization in Supabase mode.
- Keep pages focused; extract reusable tables or forms only when duplication is material.
