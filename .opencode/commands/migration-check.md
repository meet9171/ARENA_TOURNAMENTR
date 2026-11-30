---
description: Reviews Supabase migrations without executing them.
agent: supabase-dba
model: opencode/big-pickle
---

Review migration files under supabase/migrations for RLS coverage, RPC safety, constraints, indexes, and idempotent synthetic seed compatibility. Use the MCP check_migrations tool when available. Do not connect to a database or execute writes. $ARGUMENTS
