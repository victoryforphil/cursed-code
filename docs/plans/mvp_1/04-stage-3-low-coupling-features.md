# Stage 3 - Low-coupling feature plugins

## Goal

- Port low-coupling features first to validate plugin ergonomics.

## Scope

- Skills:
  - loader plugins,
  - built-in skill plugins,
  - skill MCP runtime adapters.
- Commands:
  - command discovery plugin,
  - built-in command packs.
- Static tool families:
  - grep/glob/ast/session manager.

## Step-by-step

1. Create `@cursedcode/skill-*` packages and register via core contracts.
2. Create `@cursedcode/command-*` packages.
3. Create `@cursedcode/tools-*` static packages.
4. Prefix exposed tool IDs with `cursed_`.
5. Ensure plugin dependency declarations are explicit and minimal.
6. Update preset(s) to consume these packages through `runtime-compose`.

## Pairing guidance

- Keep `skill-loader` and `skill-mcp-runtime` paired in default preset.
- Keep command discovery paired with built-in command packs in default preset.
- Keep static tools separate for true a-la-carte install.

## Explorer usage

- Subagent A: map upstream skill source precedence rules.
- Subagent B: map upstream slash command discovery behavior.
- Subagent C: map static tool argument/description parity requirements.

## Deliverables

- Functional low-coupling plugins integrated into runtime compose.
- Parity matrix updated for each feature moved.

## Verification

- `moon run skill_loader:test`
- `moon run command_loader:test`
- `moon run tools_static:test`
- `moon run preset_minimal:test`

## Exit criteria

- Skills/commands/static tools are independently installable.
- No regressions in composed preset behavior for this scope.

## Stage 3 execution notes (2026-02-16)

- Added skill packages:
  - `@cursedcode/skill-loader-core`
  - `@cursedcode/skill-runtime`
  - `@cursedcode/skill-mcp-runtime`
- Added command packages:
  - `@cursedcode/command-loader`
  - `@cursedcode/command-builtin-pack`
- Added static tool packages:
  - `@cursedcode/tools-search`
  - `@cursedcode/tools-ast`
  - `@cursedcode/tools-session`
- Added preset wiring and integration checks:
  - `@cursedcode/preset-default`
  - `packages/qa/tools-static`
