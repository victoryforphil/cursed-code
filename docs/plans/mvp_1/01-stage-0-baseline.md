# Stage 0 - Baseline and parity freeze

## Goal

- Freeze scope, parity target, and conflict policy before implementation.

## Inputs

- `docs/plans/mvp_1/00-context-and-decisions.md`
- `docs/feature-inventory.md`
- `docs/modularization-boundaries.md`
- `docs/effort-ranking.md`
- `docs/roadmap.md`
- Upstream README/features/config docs.

## Step-by-step

1. Confirm package/runtime naming policy is documented everywhere it matters.
2. Confirm staged roadmap aligns with low-coupling-first extraction.
3. Seed `09-parity-matrix.md` with initial status values for all known feature families.
4. Record conflict policy (duplicate tool IDs, hook order slot collisions, alias behavior).
5. Record baseline assumptions in `10-risks-and-open-questions.md`.

## Explorer usage

- Spawn `explore` subagent A for upstream feature list tracing.
- Spawn `explore` subagent B for hook order and event mutation tracing.
- Spawn `explore` subagent C for tool ID collision scanning.

## Deliverables

- Stage docs are complete and internally consistent.
- Parity matrix has initial rows and status placeholders.
- Risks/open questions includes known blockers and decision queue.

## Verification

- Manual consistency check across:
  - `docs/plans/mvp_1/00-context-and-decisions.md`
  - `docs/plans/mvp_1/09-parity-matrix.md`
  - `docs/plans/mvp_1/10-risks-and-open-questions.md`

## Exit criteria

- No unresolved ambiguity about naming, package strategy, or stage order.
- MVP-1 can begin coding at Stage 1 without new architecture decisions.

## Stage 0 execution notes (2026-02-16)

### Scope, dependencies, and risks

- Scope:
  - freeze naming policy, parity families, and conflict contracts before coding.
- Dependencies:
  - `00-context-and-decisions.md`, `09-parity-matrix.md`, `10-risks-and-open-questions.md`,
  - upstream feature/config/hook/tool references listed in this stage and in `mvp1.prompt.md`.
- Primary risks:
  - tool ID collisions,
  - hook/mutation ordering drift,
  - hidden lifecycle side effects outside hook registration,
  - config/model/category precedence drift.

### Files updated for this stage

- `README.md`
- `docs/plans/mvp_1/00-context-and-decisions.md`
- `docs/plans/mvp_1/09-parity-matrix.md`
- `docs/plans/mvp_1/10-risks-and-open-questions.md`

### Parity checks for Stage 0

- Ensure parity matrix covers upstream README/docs feature families (including OAuth, model/category resolution, and interactive terminal).
- Ensure intentional deviations (prefixed IDs and opt-in aliases) are explicitly tracked and status-labeled.
- Ensure conflict policy for tool ID aliases and hook mutation ordering is documented before Stage 1 scaffolding.

### Roadmap alignment check

- Confirmed `docs/roadmap.md` implementation order remains low-coupling-first (`skills`, `commands`, static `tools`) before hook/lifecycle extraction.
