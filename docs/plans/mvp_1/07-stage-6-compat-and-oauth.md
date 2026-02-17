# Stage 6 - Compatibility plugins and OAuth

## Goal

- Port compatibility systems and optional alias behavior safely.

## Scope

- Claude compatibility packages:
  - commands,
  - skills,
  - agents,
  - MCP loaders,
  - hook bridge,
  - transcript/todo/session artifact handling.
- OAuth support package:
  - `@cursedcode/mcp-oauth`.
- Alias plugin(s):
  - opt-in unprefixed tool/agent alias exposure.

## Step-by-step

1. Implement `@cursedcode/compat-claude-*` packages with isolated responsibilities.
2. Port storage/artifact compatibility paths and schema guards.
3. Implement `@cursedcode/mcp-oauth` as optional extension to MCP runtime.
4. Implement compat alias plugin with explicit opt-in.
5. Ensure default preset remains prefixed-only by design.

## Explorer usage

- Subagent A: trace upstream Claude compatibility loaders and path logic.
- Subagent B: trace artifact format expectations across storage backends.
- Subagent C: trace upstream OAuth integration points and failure modes.

## Deliverables

- Working compatibility and OAuth plugins.
- Alias plugin with conflict-safe behavior and tests.

## Verification

- `moon run compat_claude_all:test`
- `moon run mcp_oauth:test`
- `moon run compat_aliases:test`

## Exit criteria

- Compatibility fixtures pass for intended scope.
- Alias behavior is fully opt-in and conflict-safe.

## Stage 6 execution notes (2026-02-16)

- Added Claude compatibility plugin set:
  - `@cursedcode/compat-claude-commands`
  - `@cursedcode/compat-claude-skills`
  - `@cursedcode/compat-claude-agents`
  - `@cursedcode/compat-claude-mcp`
  - `@cursedcode/compat-claude-hooks`
  - `@cursedcode/compat-claude-artifacts`
- Added OAuth extension package:
  - `@cursedcode/mcp-oauth`
- Added opt-in alias package:
  - `@cursedcode/compat-unprefixed-aliases`
- Added compatibility verification projects:
  - `packages/qa/compat-claude-all`
  - `packages/qa/compat-aliases`
