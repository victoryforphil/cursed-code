# AGENTS

This file is the operating guide for humans and coding agents working in `cursed-code`.

## Mission

- Build a modular, a-la-carte alternative to `oh-my-opencode`.
- Preserve useful upstream behavior while reducing all-or-nothing adoption.
- Keep shared logic centralized and module boundaries explicit.

## Working mode

- Prefer docs-first when changing architecture or module boundaries.
- Keep changes small, composable, and easy to review.
- Avoid speculative abstractions that are not needed by current modules.

## Source of truth

- Product direction: `README.md`
- Engineering conventions: `STYLE.md`
- Planning and architecture docs: `docs/`
- Local workspace automation and helpers: `.opencode/` and `scripts/`

## Key architecture constraints

- Hook ordering is a contract, not an implementation detail.
- Session lifecycle, background tasking, and tmux orchestration are tightly coupled.
- Config merge precedence must stay deterministic across providers, agents, tools, MCP, and commands.
- Continuation and recovery systems interact; avoid partial ports that break stop conditions.
- Compatibility layers must account for storage backend differences and artifact shape expectations.

## Module boundary rules

- Feature modules should depend on `core`, not on each other directly, unless explicitly documented.
- Shared types, lifecycle contracts, and config normalization belong in `core`.
- Avoid import-time side effects; register modules through explicit setup/compose entry points.
- New cross-module dependencies require a short note in `docs/modularization-boundaries.md`.

## Required workflow for non-trivial changes

- Confirm target phase in `docs/roadmap.md`.
- Check feature dependency notes in `docs/feature-inventory.md`.
- If boundaries shift, update `docs/modularization-boundaries.md` first or alongside code.
- Size and risk-check against `docs/effort-ranking.md` for sequencing sanity.
- Implement and run relevant verification commands for touched areas.

## Definition of done

- Behavior is documented and aligned with module boundaries.
- Changes are minimal, readable, and DRY.
- No hidden coupling introduced without documentation.
- Any new module or major feature includes a short usage note.

## When unsure

- Choose the simpler design.
- Preserve lifecycle correctness over feature breadth.
- Write down assumptions in `docs/` before expanding scope.
