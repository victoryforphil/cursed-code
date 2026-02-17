# Stage 1 - Moon + Bun monorepo foundation

## Goal

- Establish a stable workspace for independently publishable `@cursedcode/*` packages.

## Inputs

- `docs/plans/mvp_1/00-context-and-decisions.md`
- `docs/modularization-boundaries.md`
- Dark-factory Moon patterns:
  - `/Users/alex/repos/vfp/dark-factory/.moon/workspace.yml`
  - `/Users/alex/repos/vfp/dark-factory/.moon/toolchains.yml`
  - `/Users/alex/repos/vfp/dark-factory/dark_core/moon.yml`

## Step-by-step

1. Add root Bun workspace config with package globs for `packages/**`.
2. Add Moon workspace files:
   - `.moon/workspace.yml` with explicit project map.
   - `.moon/toolchains.yml` pinning Bun.
3. Create base package folders and initial package manifests:
   - `packages/core/core`
   - `packages/runtime/runtime-compose`
   - `packages/presets/preset-minimal`
4. Add per-project `moon.yml` with standard tasks:
   - `install`, `build`, `check`, `test`.
5. Add root script wrappers under `scripts/` that invoke Moon targets via Bun.
6. Add a workspace consistency guard script to prevent project-map drift.

## Explorer usage

- Subagent A: gather Moon monorepo best practices for TypeScript + Bun.
- Subagent B: compare dark-factory task patterns to proposed cursed-code task template.
- Subagent C: scan for project naming pitfalls in Moon with scoped npm package names.

## Deliverables

- New Moon workspace and toolchain config.
- Seed packages compile and run checks.
- Standardized task contract across seed packages.

## Verification

- `bun install`
- `moon :install`
- `moon run core:check`
- `moon run runtime_compose:check`
- `moon run preset_minimal:check`

## Exit criteria

- Workspace graph is deterministic and reproducible.
- Seed packages are independently addressable and checkable.

## Stage 1 execution notes (2026-02-16)

- Added Bun workspace root (`package.json`) and TypeScript base config (`tsconfig.base.json`).
- Added Moon workspace and toolchain files:
  - `.moon/workspace.yml`
  - `.moon/toolchains.yml`
- Seeded foundational packages:
  - `@cursedcode/core`
  - `@cursedcode/runtime-compose`
  - `@cursedcode/preset-minimal`
- Added project scripts:
  - `scripts/install.sh.ts`
  - `scripts/check.sh.ts`
  - `scripts/test.sh.ts`
  - `scripts/dev.sh.ts`
  - `scripts/validate_workspace.sh.ts`
