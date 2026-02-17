# Testing and QA Playbook

This document is the practical test guide for `cursed-code`.

Use it to set up a local environment, run fast confidence checks, and verify each component family before release.

## 1) Prerequisites

- Bun installed (`bun --version`)
- Moon installed and available in PATH (`moon --version`)
- Repo checked out and dependencies installed

From repo root:

```bash
bun install
bun scripts/validate_workspace.sh.ts
```

If workspace validation fails, fix `.moon/workspace.yml` project mapping or missing `moon.yml`/`package.json` in listed projects.

## 2) Quick confidence checks

Run these first after any change:

```bash
moon :check
moon :test
moon :build
```

Expected result:

- all tasks complete successfully,
- no failing project targets,
- no unexpected package graph errors.

## 3) Component verification matrix

### Core/runtime contracts

- Command: `moon run core:test`
- Covers:
  - deterministic config merge,
  - ID prefix/collision policy,
  - hook ordering/collision safety,
  - model/category resolution precedence.

### Hooks and transform behavior

- Command: `moon run hooks_all:test`
- Covers:
  - hook ordering in composed runtime,
  - context injection then validation transform order.

### Lifecycle behavior (background + tmux)

- Command: `moon run integration_lifecycle:test`
- Covers:
  - background task launch/cancel/cleanup order,
  - tmux create/attach/detach/close/cleanup order,
  - composed lifecycle stack with continuation hooks.

### Static tools family

- Command: `moon run tools_static:test`
- Covers:
  - search/ast/session tool family composition.

### Agent package set

- Command: `moon run agents_all:test`
- Covers:
  - per-agent package registration,
  - cursed-prefixed agent IDs.

### Compatibility packs

- Command: `moon run compat_claude_all:test`
- Covers:
  - Claude compatibility config surfaces.

- Command: `moon run compat_aliases:test`
- Covers:
  - opt-in-only unprefixed alias behavior.

### Presets

- Commands:
  - `moon run preset_minimal:test`
  - `moon run preset_default:test`
  - `moon run preset_full:test`
- Covers:
  - baseline/default/full assembly correctness,
  - expected tool presence in each preset.

### MCP and release harness

- Commands:
  - `moon run mcp_oauth:test`
  - `moon run parity:test`
  - `moon run release_checks:test`
- Covers:
  - OAuth config surfacing,
  - parity matrix status schema validity,
  - release-doc and workspace assumptions.

## 4) QA flows by change type

### If you touched core/runtime composition

Run:

```bash
moon run core:test
moon run hooks_all:test
moon run integration_lifecycle:test
```

### If you touched a tool package

Run:

```bash
moon run tools_static:test
moon run preset_default:test
```

Add/adjust package-local tests in that tool package when behavior changed.

### If you touched hooks/continuation/lifecycle

Run:

```bash
moon run hooks_all:test
moon run integration_lifecycle:test
```

### If you touched compat or naming behavior

Run:

```bash
moon run compat_aliases:test
moon run compat_claude_all:test
moon run core:test
```

### If you touched docs/plans/parity matrix

Run:

```bash
moon run parity:test
moon run release_checks:test
```

## 5) Release candidate checklist

Run in this order:

```bash
bun scripts/validate_workspace.sh.ts
moon :check
moon :test
moon :build
moon run parity:test
moon run release_checks:test
```

Then confirm:

- `docs/plans/mvp_1/09-parity-matrix.md` status values are current.
- `docs/plans/mvp_1/11-stage-completion-report.md` reflects latest hardening scope.
- `README.md`, `docs/presets.md`, and `docs/migration-from-oh-my-opencode.md` match shipped behavior.

## 6) Troubleshooting

- **Moon cache noise in git status**
  - Ensure `.moon/cache/` is ignored (already configured).
- **Workspace validation fails**
  - Verify every project in `.moon/workspace.yml` has `moon.yml` and `package.json`.
- **Prefix policy test failures**
  - Tool IDs must be `cursed_*`; agent IDs must be `cursed-*` unless compat alias mode is explicitly enabled.
- **Parity row not promotable**
  - Keep row at `in progress` until fixture-backed tests are committed and verification command is recorded.
