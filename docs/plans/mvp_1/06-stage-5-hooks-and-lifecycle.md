# Stage 5 - Hooks and lifecycle-sensitive features

## Goal

- Port hook packs and lifecycle-sensitive systems without breaking ordering contracts.

## Scope

- Hook packs:
  - session hooks,
  - tool guard hooks,
  - transform hooks,
  - continuation hooks.
- Lifecycle-sensitive modules:
  - `@cursedcode/bg-tasks`,
  - `@cursedcode/tmux-subagents`.

## Step-by-step

1. Encode hook event model in core with explicit order slots.
2. Port hook packs into separate `@cursedcode/hooks-*` packages.
3. Implement background manager plugin and tmux manager plugin using shared lifecycle contracts.
4. Ensure callbacks between background and tmux systems use typed event contracts only.
5. Add recovery/continuation integration tests for stop conditions and resume behavior.

## Pairing guidance

- Pair `bg-tasks` and `tmux-subagents` in default/full presets.
- Pair continuation hooks with session recovery hooks in default/full presets.

## Explorer usage

- Subagent A: trace upstream hook execution order in event handlers.
- Subagent B: trace continuation + recovery interaction points.
- Subagent C: trace background-to-tmux callback flows.

## Deliverables

- Hook packs and lifecycle modules wired through runtime compose.
- Deterministic hook order test coverage.

## Verification

- `moon run hooks_all:test`
- `moon run bg_tasks:test`
- `moon run tmux_subagents:test`
- `moon run integration_lifecycle:test`

## Exit criteria

- Hook order is deterministic and documented.
- Stop/resume/recovery behavior passes regression scenarios.

## Stage 5 execution notes (2026-02-16)

- Added hook-pack modules:
  - `@cursedcode/hooks-session`
  - `@cursedcode/hooks-guard`
  - `@cursedcode/hooks-transform`
  - `@cursedcode/hooks-continuation`
  - `@cursedcode/hooks-productivity`
- Added lifecycle modules:
  - `@cursedcode/bg-tasks`
  - `@cursedcode/tmux-subagents`
- Added integration verifiers:
  - `packages/qa/hooks-all`
  - `packages/qa/integration-lifecycle`
