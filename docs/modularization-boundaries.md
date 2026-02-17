# Modularization Boundaries

This document defines module responsibilities, allowed dependencies, and composition contracts for `cursed-code`.

## Goals

- Let users adopt subsystems independently.
- Keep shared logic centralized and DRY.
- Prevent hidden coupling between feature modules.
- Preserve upstream behavior where coupling is intentional.

## Target module map

- `core`
  - Shared types, config schema/normalization, lifecycle contracts, feature flags, registries, logging primitives.
  - Owns no product-specific feature behavior.
- `agents`
  - Built-in agent definitions, agent metadata, category-aware model resolution, prompt composition helpers.
- `tools`
  - Tool factories and registration glue for static tool families.
- `skills`
  - Skill source loading, merge precedence, built-in skill packaging, skill metadata model.
- `commands`
  - Built-in slash command packaging and command discovery/loading.
- `background-tasking`
  - Background task manager, state transitions, cancellation, output retrieval.
- `tmux-subagents`
  - tmux pane/session orchestration for background and delegated sessions.
- `hooks`
  - Hook factories grouped by lifecycle domain (session, continuation, guard, transform, skill).
- `claude-compat`
  - Claude configuration loaders, transcript/todo compatibility, hook bridge, plugin compatibility adapters.
- `mcp-runtime`
  - Skill MCP manager and optional OAuth support for remote MCP endpoints.
- `runtime-compose`
  - Thin composition layer equivalent to upstream `src/index.ts` wiring modules into OpenCode plugin interface.

## Dependency rules (hard constraints)

- Feature modules depend on `core` only unless this file explicitly allows an exception.
- `runtime-compose` may depend on all modules; all other modules should not depend on `runtime-compose`.
- `hooks` may reference typed contracts from `agents`, `skills`, and `background-tasking`, but should not import their internal implementations.
- `tools` may depend on `skills`, `commands`, `background-tasking`, and `mcp-runtime` contracts through interfaces, not direct concrete classes when possible.
- `tmux-subagents` and `background-tasking` may have a documented bidirectional runtime interaction only via event/callback contracts in `core`.
- `claude-compat` must not mutate core runtime state at import time.
- Any new cross-feature dependency requires a note in this document and in the relevant phase section in `docs/roadmap.md`.

## Allowed dependency matrix

`Y` means direct dependency is allowed.

| from \ to | core | agents | tools | skills | commands | background-tasking | tmux-subagents | hooks | claude-compat | mcp-runtime | runtime-compose |
|---|---|---|---|---|---|---|---|---|---|---|---|
| core | - | N | N | N | N | N | N | N | N | N | N |
| agents | Y | - | N | Y (contracts) | N | N | N | N | N | N | N |
| tools | Y | Y (contracts) | - | Y | Y | Y | Y (events/contracts) | N | N | Y | N |
| skills | Y | N | N | - | N | N | N | N | Y (optional source) | Y | N |
| commands | Y | N | N | Y (optional templates) | - | N | N | N | Y (optional source) | N | N |
| background-tasking | Y | N | N | N | N | - | Y (contracts/events) | N | N | N | N |
| tmux-subagents | Y | N | N | N | N | Y (contracts/events) | - | N | N | N | N |
| hooks | Y | Y (metadata/contracts) | Y (tool names/contracts) | Y (metadata/contracts) | N | Y | Y | - | Y (bridge) | N | N |
| claude-compat | Y | Y (agent schema) | Y (tool schema) | Y | Y | N | N | Y (bridge) | - | Y (mcp config) | N |
| mcp-runtime | Y | N | Y (tool adapters) | Y | N | N | N | N | Y (oauth compat) | - | N |
| runtime-compose | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | - |

## Composition contracts

- Import-time behavior
  - No feature module performs side effects on import.
  - Module setup must happen via explicit `create*` or `register*` entrypoints.
- Registration order
  - Config load and normalization must run before manager/tool/hook creation.
  - Managers before tools.
  - Tools before hooks requiring runtime skill/category data.
  - Plugin interface binding last.
- Hook contract
  - Hook order is explicit and versioned.
  - Reordering hooks is a breaking change unless semantically equivalent and validated.

## Shared core ownership

The following always live in `core`:

- Config precedence and merge utilities.
- Feature flag model and defaults.
- Session and task lifecycle event contracts.
- Shared logger, error envelope shape, and recovery callback contracts.
- Cross-module type definitions used by more than one feature family.

## Known high-coupling seams

- Continuation pipeline: stop guards, todo continuation, Atlas logic, and recovery callbacks.
- Session recovery interaction with background and continuation state.
- Background session creation callbacks consumed by tmux session orchestration.
- Tool registry requiring merged skill/category metadata and manager capabilities.
- Claude compatibility bridge interacting with transform hooks and runtime artifacts.

## Boundary change protocol

When introducing a new dependency between feature modules:

1. Add a short "why" note to this file under an `Exceptions` section.
2. Record migration impact in `docs/roadmap.md` for the current phase.
3. Add at least one verification step proving lifecycle behavior remains intact.

## Exceptions

- None yet.
