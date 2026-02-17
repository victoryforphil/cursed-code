# Roadmap

Phased plan for building `cursed-code` as a modular, a-la-carte alternative to `oh-my-opencode`.

## Guiding principles

- Preserve lifecycle correctness first, feature breadth second.
- Extract low-coupling modules before high-coupling runtime pieces.
- Keep `core` contracts stable and versioned during migration.
- Require parity checks for every phase that touches behavior.

## Phase 0 - Architecture baseline (current)

Goal:

- Establish source-of-truth docs for scope, boundaries, effort, and sequencing.

Deliverables:

- `README.md` rewritten for modular product direction.
- Root `AGENTS.md` with contributor workflow and constraints.
- `docs/feature-inventory.md`
- `docs/modularization-boundaries.md`
- `docs/effort-ranking.md`
- `docs/roadmap.md`

Exit criteria:

- Shared understanding of module boundaries and extraction order.
- No open architectural blockers for Phase 1.

## Phase 1 - Low-coupling module extraction

Goal:

- Extract modules with minimal lifecycle coupling to prove modular scaffolding.

Scope:

- `skills` module: source loading + built-in skills.
- `commands` module: command discovery + built-in commands.
- `tools` module (subset): grep/glob/AST/session tool families.

Out of scope:

- Continuation hooks, background managers, tmux orchestration.
- Claude compatibility bridge.

Exit criteria:

- Modules can be enabled/disabled independently through composition.
- Equivalent outputs for skill/command discovery on fixture configs.

Verification targets:

- Discovery parity tests for skills and commands.
- Tool registry parity tests for extracted static tools.

## Phase 2 - Core runtime contracts

Goal:

- Build stable `core` contracts and deterministic config/runtime composition.

Scope:

- Config schema and merge precedence logic.
- Agent/category resolution contracts and dynamic prompt metadata interfaces.
- Tool registry composition APIs for module interoperability.
- `mcp-runtime` without OAuth advanced flows.

Exit criteria:

- Deterministic config merge parity against representative upstream fixtures.
- Agent + category + skill metadata composes without implicit cross-module imports.

Verification targets:

- Snapshot tests for merged config output.
- Enabled tool set parity by config fixture.
- Agent metadata and category inheritance tests.

## Phase 3 - Hook stack modularization

Goal:

- Extract hook system while preserving order-sensitive behavior.

Scope:

- Session hooks, tool-guard hooks, transform hooks, continuation hooks.
- Safe hook creation and hook enable/disable policy.

Out of scope:

- Full background/tmux extraction finalization (phase 4).

Exit criteria:

- Hook order explicitly declared and covered by tests.
- Stop/resume/continuation behavior preserved for key scenarios.

Verification targets:

- Ordered hook registration tests by event.
- Regression scenarios for continuation guard + recovery interactions.

## Phase 4 - High-coupling lifecycle and compatibility

Goal:

- Port high-coupling subsystems that depend on lifecycle fidelity.

Scope:

- `background-tasking` + `tmux-subagents` with callback/event contracts.
- `claude-compat` loaders and artifact parity.
- Optional OAuth flows for remote MCP in `mcp-runtime`.

Exit criteria:

- Background and tmux cleanup behavior validated across success/failure paths.
- Claude compatibility fixtures pass for commands/skills/agents/MCP artifacts.

Verification targets:

- Background execution integration tests (launch, complete, cancel).
- Session recovery tests with continuation hooks active.
- Compatibility artifact schema and fixture tests.

## Phase 5 - Hardening and release prep

Goal:

- Stabilize module APIs and publish clear adoption paths.

Scope:

- End-to-end parity matrix (what is identical, what is intentionally different).
- Upgrade/migration guide for adopters.
- Module-level usage docs and examples.
- Performance and reliability checks for long-running sessions.

Exit criteria:

- Stable module APIs with documented versioning expectations.
- MVP release candidate with validated core modular workflows.

## Implementation order summary

1. skills
2. commands
3. static tools
4. core config and composition contracts
5. agents and dynamic prompt metadata
6. hook stack extraction
7. background/tmux lifecycle extraction
8. claude compatibility and OAuth hardening

## Phase ownership notes

- Boundary or dependency changes must be recorded in `docs/modularization-boundaries.md`.
- Any phase that changes behavior must include a parity or regression test plan before merge.
