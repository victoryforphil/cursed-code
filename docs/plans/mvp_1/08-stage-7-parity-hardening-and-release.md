# Stage 7 - Parity hardening and release prep

## Goal

- Convert MVP implementation into a stable, verifiable release candidate.

## Step-by-step

1. Finalize parity matrix status for all feature families.
2. Build fixture-based parity harness for representative upstream scenarios.
3. Validate default, minimal, and full preset behavior.
4. Add migration and adoption docs for users coming from upstream setup.
5. Prepare package release workflow and versioning policy.

## Explorer usage

- Subagent A: collect missing parity coverage from upstream docs/code.
- Subagent B: cross-check docs vs implementation for drift.
- Subagent C: identify package graph/versioning risk before release.

## Deliverables

- Green parity/regression suite.
- Preset docs and migration docs.
- Release checklist and package publish plan.

## Verification

- `moon run parity:test`
- `moon run preset_minimal:test`
- `moon run preset_default:test`
- `moon run preset_full:test`
- `moon run release_checks:check`

## Exit criteria

- Parity matrix is explicit and current.
- MVP-1 release candidate is reproducible and documented.

## Stage 7 execution notes (2026-02-16)

- Added parity and release harness projects:
  - `packages/qa/parity`
  - `packages/qa/release-checks`
- Added operator-facing docs:
  - `docs/presets.md`
  - `docs/migration-from-oh-my-opencode.md`
  - `docs/release-checklist.md`
- Validated preset and release checks via Moon targets.
- Current parity status:
  - majority of rows are `validated`,
  - remaining `in progress` rows are explicitly tracked in `09-parity-matrix.md` for deeper parity follow-up (model/category precedence, context injection/transform fidelity, and lifecycle depth details).
