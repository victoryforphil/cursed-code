# MVP 1 Implementation Prompt

You are implementing `cursed-code` as a Bun + Moon monorepo of scoped, a-la-carte plugins.

## Hard constraints

- Package scope must be `@cursedcode/*`.
- Do not bundle agents. Each agent is an independent package.
- Keep agent naming near upstream `oh-my-opencode` semantics.
- Runtime naming policy:
  - agent IDs use `cursed-` prefix,
  - tool IDs use `cursed_` prefix.
- Default preset is prefixed-only.
- Unprefixed aliases are opt-in via compatibility plugin(s).
- Preserve feature parity for all upstream README/docs feature families.

## Source of truth

- Local docs:
  - `docs/feature-inventory.md`
  - `docs/modularization-boundaries.md`
  - `docs/effort-ranking.md`
  - `docs/roadmap.md`
  - `docs/plans/mvp_1/*.md`
- Upstream docs/code:
  - `/Users/alex/repos/other/oh-my-opencode/README.md`
  - `/Users/alex/repos/other/oh-my-opencode/docs/features.md`
  - `/Users/alex/repos/other/oh-my-opencode/docs/configurations.md`
  - `/Users/alex/repos/other/oh-my-opencode/src/index.ts`
  - `/Users/alex/repos/other/oh-my-opencode/src/create-managers.ts`
  - `/Users/alex/repos/other/oh-my-opencode/src/create-tools.ts`
  - `/Users/alex/repos/other/oh-my-opencode/src/create-hooks.ts`
  - `/Users/alex/repos/other/oh-my-opencode/src/plugin-interface.ts`

## Working model

- Execute one stage at a time using:
  - `01-stage-0-baseline.md`
  - `02-stage-1-monorepo-foundation.md`
  - `03-stage-2-core-contracts.md`
  - `04-stage-3-low-coupling-features.md`
  - `05-stage-4-agent-pluginization.md`
  - `06-stage-5-hooks-and-lifecycle.md`
  - `07-stage-6-compat-and-oauth.md`
  - `08-stage-7-parity-hardening-and-release.md`

## Required stage loop

At stage start:

1. Restate scope, dependencies, and risks.
2. List exact files/packages to change.
3. Define parity checks for this stage.

During stage:

1. Keep changes modular and explicit.
2. Avoid hidden cross-module dependencies.
3. Update docs when boundaries/assumptions change.

At stage end:

1. Run verification commands.
2. Update `docs/plans/mvp_1/09-parity-matrix.md`.
3. Update `docs/plans/mvp_1/10-risks-and-open-questions.md` if needed.
4. Summarize what changed and why.

## Explorer subagent requirements

- Use `explore` subagent for discovery and source tracing.
- Spawn multiple `explore` subagents in parallel when tasks are independent.
- Typical split:
  - subagent A: upstream behavior tracing,
  - subagent B: local code impact mapping,
  - subagent C: parity/test gap detection.
- Synthesize subagent findings before writing final implementation changes.

## Package target shape

- Core/runtime:
  - `@cursedcode/core`
  - `@cursedcode/runtime-compose`
- Agents:
  - `@cursedcode/agent-sisyphus`
  - `@cursedcode/agent-prometheus`
  - `@cursedcode/agent-atlas`
  - `@cursedcode/agent-hephaestus`
  - `@cursedcode/agent-oracle`
  - `@cursedcode/agent-librarian`
  - `@cursedcode/agent-explore`
  - `@cursedcode/agent-multimodal-looker`
  - `@cursedcode/agent-metis`
  - `@cursedcode/agent-momus`
- Feature families:
  - `@cursedcode/tools-*`
  - `@cursedcode/hooks-*`
  - `@cursedcode/skill-*`
  - `@cursedcode/compat-claude-*`
  - `@cursedcode/bg-tasks`
  - `@cursedcode/tmux-subagents`
  - `@cursedcode/mcp-oauth`
  - `@cursedcode/preset-*`
  - `@cursedcode/compat-unprefixed-aliases`

## Definition of done per stage

- Stage acceptance criteria are met.
- Relevant checks/tests pass.
- Parity matrix is updated.
- No undocumented boundary shifts.

Begin with Stage 0.
