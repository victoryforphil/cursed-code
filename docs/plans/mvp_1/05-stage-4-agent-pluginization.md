# Stage 4 - Per-agent pluginization

## Goal

- Port agents as independent packages with no agent bundle dependency.

## Target packages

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

## Naming policy

- Runtime agent IDs are prefixed `cursed-`.
- Keep label and behavior naming near upstream semantics.

## Step-by-step

1. Define shared agent manifest schema in `@cursedcode/core` contracts.
2. Implement one package per agent with:
   - identity and description,
   - default model config,
   - prompt/system fragments,
   - required tools/skills/categories metadata.
3. Register each agent plugin independently through runtime compose.
4. Add optional preset packages for common combinations (without bundling into one agent package).
5. Add tests for agent metadata resolution and category/model inheritance behavior.

## Explorer usage

- Subagent A: source-trace each upstream agent definition and prompt builder.
- Subagent B: map category/model inheritance behavior.
- Subagent C: map agent-to-tool dependency assumptions.

## Deliverables

- All target agents available as separate plugin packages.
- Presets compose agent sets without introducing cross-agent package coupling.

## Verification

- `moon run agents_all:test`
- `moon run runtime_compose:test`
- `moon run preset_default:test`

## Exit criteria

- Agents are installable independently and resolve correctly at runtime.
- No hidden cross-agent imports are introduced.

## Stage 4 execution notes (2026-02-16)

- Implemented one package per target agent:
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
- Added aggregate validation package:
  - `packages/qa/agents-all` (`moon run agents_all:test`)
