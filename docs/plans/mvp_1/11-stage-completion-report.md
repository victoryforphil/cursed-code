# MVP 1 Stage Completion Report

Date: 2026-02-16

## Outcome

- Stages 0 through 7 were executed in sequence.
- Monorepo scaffold, package graph, core/runtime contracts, feature family packages, compatibility packs, and parity/release harnesses are in place.
- Workspace verification (`moon :check`, `moon :test`, `moon :build`) is green.

## Goal alignment

The implementation matches the MVP goal at a modular packaging and workflow level:

- `@cursedcode/*` scoped package graph exists.
- Per-agent packaging is implemented (no bundled agent pack).
- Prefixed runtime naming policy is enforced in composition contracts.
- Opt-in unprefixed alias plugin exists and is verified.
- Preset + migration docs are present for practical adoption.

## Remaining parity depth work

The previous `in progress` rows were closed with fixture-backed tests.

Remaining scope is now concentrated in `not started` rows in `09-parity-matrix.md`:

- LSP toolset parity (`@cursedcode/tools-lsp`),
- Config locations and JSONC support parity in `@cursedcode/core`.

## Recommended next pass

1. Implement remaining not-started parity rows (LSP toolset, config locations + JSONC support).
2. Add fixture corpora directly derived from upstream behavior for those rows.
3. Promote rows to validated only after fixture parity passes.

## Execution plan (next iteration)

### Iteration A: open remaining not-started parity rows

1. Start `@cursedcode/tools-lsp` with contract and failure-shape fixtures.
2. Implement config location + JSONC parser parity fixtures in `@cursedcode/core`.
3. Move those rows from `not started` to `in progress` with concrete verification commands.

### Iteration B: promote new parity rows to validated

1. Validate LSP command contracts against representative upstream scenarios.
2. Validate config file discovery and JSONC edge-case handling parity.
3. Update matrix verification commands and mark rows `validated` when fixtures pass.

## Risk watchlist for next pass

- LSP tool contracts may diverge on argument/response shapes if fixtures are too narrow.
- Config parity can drift across filesystem edge cases (user/global/project precedence).
- JSONC parser behavior can diverge on comments/trailing commas unless explicitly fixture-tested.

## Tracking update

- Active backlog details are now explicitly maintained in `09-parity-matrix.md` under `Next-wave hardening backlog`.
- QA execution guidance is centralized in `TESTING.md` for component-by-component verification.
