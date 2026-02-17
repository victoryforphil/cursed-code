# Stage 2 - Core contracts and runtime composition

## Goal

- Implement the contract layer and deterministic composition engine.

## Inputs

- `docs/modularization-boundaries.md`
- `docs/feature-inventory.md`
- `docs/plans/mvp_1/09-parity-matrix.md`
- Upstream composition entrypoints in `src/index.ts` and `src/plugin-interface.ts`.

## Step-by-step

1. Implement `@cursedcode/core` contracts:
   - plugin manifest shape,
   - registry APIs (`registerAgent`, `registerTool`, `registerHook`, etc.),
   - dependency declarations (`requires`, `optional`, `conflicts`).
2. Define deterministic ordering model:
   - config fragments,
   - managers/services,
   - tools,
   - skills/commands/agents,
   - hooks by event + slot.
3. Implement `@cursedcode/runtime-compose`:
   - plugin load and validation,
   - conflict handling policy,
   - final OpenCode interface assembly.
4. Enforce ID policy:
   - agents prefixed `cursed-`,
   - tools prefixed `cursed_`.
5. Define optional aliasing extension point for compat plugin(s).

## Conflict policy (must implement)

- Duplicate tool ID:
  - default: error at compose time,
  - allowed only when explicit alias/override plugin is enabled.
- Duplicate agent ID:
  - error at compose time.
- Hook slot collision:
  - deterministic sort by slot then declared weight,
  - hard error if same slot + same weight + non-mergeable.
- Config fragment collision:
  - deterministic precedence with explicit source labels.

## Explorer usage

- Subagent A: trace upstream hook order and capture exact event sequencing.
- Subagent B: map upstream config merge precedence handlers.
- Subagent C: enumerate existing tool IDs to pre-seed collision tests.

## Deliverables

- Core contract package with tests.
- Runtime compose package with conflict validation and deterministic order tests.

## Verification

- `moon run core:test`
- `moon run runtime_compose:test`
- `moon run core:check`
- `moon run runtime_compose:check`

## Exit criteria

- Composition is deterministic and validated by tests.
- Plugin ID collision policy is enforced.

## Stage 2 execution notes (2026-02-16)

- Implemented core contract surface in `packages/core/core/src/index.ts`:
  - plugin manifest types,
  - deterministic config fragment merge,
  - hook ordering model by event + slot + weight,
  - dependency/conflict validation,
  - duplicate tool/agent detection,
  - prefixed ID policy enforcement.
- Implemented runtime composition entrypoint in `packages/runtime/runtime-compose/src/index.ts`.
- Added contract and composition tests:
  - `packages/core/core/test/core.test.ts`
  - `packages/runtime/runtime-compose/test/runtime-compose.test.ts`
