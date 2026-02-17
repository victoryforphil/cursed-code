# MVP 1 Context and Decisions

This file captures the confirmed product and architecture decisions for `mvp_1`.

## Mission

- Build `cursed-code` as a modular, a-la-carte alternative to `oh-my-opencode`.
- Preserve upstream behavior where practical while making feature adoption incremental.
- Ship as a Bun + Moon monorepo with independently publishable scoped packages.

## Locked decisions

- Package scope: `@cursedcode/*`.
- Workspace model: monorepo with Moon project graph + Bun package manager.
- Agent packaging: one package per agent (no bundled agent pack).
- Runtime naming safety:
  - Agent IDs are prefixed with `cursed-`.
  - Tool IDs are prefixed with `cursed_`.
- Compatibility policy:
  - Default preset exposes prefixed names only.
  - Unprefixed aliases are opt-in via compatibility plugin(s).
- Naming convention: keep names near upstream `oh-my-opencode` where possible.

## Tool ID namespace and alias contract

- Default behavior:
  - Runtime tools are published with `cursed_*` IDs only.
  - Default preset is prefixed-only.
- Compatibility behavior:
  - Unprefixed aliases are available only through `@cursedcode/compat-unprefixed-aliases`.
  - Alias exposure is explicit opt-in, not implicit.
- Composition precedence:
  - base runtime registration,
  - prefixed cursed-code tool registration,
  - optional alias layer.
- Collision policy:
  - alias layer never overwrites an existing ID,
  - duplicate ID at compose time is a hard error with source plugin attribution.
- Stage 0 alias allowlist freeze:
  - `task`, `edit`, `grep`, `glob`, `slashcommand`, `skill`, `skill_mcp`, `interactive_bash`,
  - `session_list`, `session_read`, `session_search`, `session_info`,
  - `task_create`, `task_get`, `task_list`, `task_update`.

## Hook and mutation conflict policy

- Event payloads are mutable and flow sequentially; later handlers can overwrite prior fields.
- Reserved non-hook phases remain authoritative when defined by runtime-compose contracts.
- `tool.execute.before` policy:
  - category/default-driven `subagent_type` selection is deterministic,
  - explicit category coercion rules override earlier hook edits when configured.
- `tool.execute.after` policy:
  - consumed metadata merges before downstream hooks,
  - merge precedence is deterministic and documented in core contracts.
- `chat.message` policy:
  - template/variant selection is deterministic before hook processing,
  - post-hook payload controls continuation side effects.
- `messages.transform` policy:
  - transform order is an explicit compatibility contract,
  - context injection and validators are order-sensitive and cannot be implicitly reordered.

## Why `runtime-compose` exists

- Even with independent plugins, one layer must:
  - resolve plugin dependencies and conflicts,
  - apply deterministic registration order,
  - enforce config merge precedence,
  - produce the final OpenCode plugin interface.
- `@cursedcode/runtime-compose` is this assembly layer.
- `@cursedcode/core` remains contract-first and logic-agnostic.

## Conflict hotspots already known

- Tool ID collisions with OpenCode or third-party plugins (`task`, `edit`, `grep`, `glob`, etc.).
- Hook mutation collisions on the same event (`tool.execute.before`, `tool.execute.after`, `chat.message`, transform events).
- Config schema/fragment merge collisions and precedence drift.
- Lifecycle collisions across continuation, recovery, background tasking, and tmux orchestration.

## Source references

- Local planning docs:
  - `docs/feature-inventory.md`
  - `docs/modularization-boundaries.md`
  - `docs/effort-ranking.md`
  - `docs/roadmap.md`
- Upstream docs/code:
  - `/Users/alex/repos/other/oh-my-opencode/README.md`
  - `/Users/alex/repos/other/oh-my-opencode/docs/features.md`
  - `/Users/alex/repos/other/oh-my-opencode/docs/configurations.md`
  - `/Users/alex/repos/other/oh-my-opencode/src/index.ts`
  - `/Users/alex/repos/other/oh-my-opencode/src/create-managers.ts`
  - `/Users/alex/repos/other/oh-my-opencode/src/create-tools.ts`
  - `/Users/alex/repos/other/oh-my-opencode/src/create-hooks.ts`
  - `/Users/alex/repos/other/oh-my-opencode/src/plugin-interface.ts`
  - `/Users/alex/repos/other/oh-my-opencode/src/plugin/tool-registry.ts`

## Explorer subagent protocol

- Use `explore` subagent for discovery-heavy steps and evidence gathering.
- Spawn multiple `explore` subagents in parallel when tasks are independent.
- Keep each explore prompt specific:
  - one subagent for upstream behavior source tracing,
  - one subagent for local workspace impact mapping,
  - one subagent for fixture/test coverage gaps.
- Merge results into stage docs and parity matrix before code changes.

## Stage file index

- `01-stage-0-baseline.md`
- `02-stage-1-monorepo-foundation.md`
- `03-stage-2-core-contracts.md`
- `04-stage-3-low-coupling-features.md`
- `05-stage-4-agent-pluginization.md`
- `06-stage-5-hooks-and-lifecycle.md`
- `07-stage-6-compat-and-oauth.md`
- `08-stage-7-parity-hardening-and-release.md`
- `09-parity-matrix.md`
- `10-risks-and-open-questions.md`
- `11-stage-completion-report.md`
- `mvp1.prompt.md`
