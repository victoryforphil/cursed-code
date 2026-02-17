# Effort Ranking

Sizing and sequencing guide for `cursed-code` modularization work.

## Sizing scale

- `S`: 0.5-1 day, low coupling, clear acceptance criteria.
- `M`: 1-3 days, moderate coupling, requires focused integration checks.
- `L`: 3-7 days, high coupling or broad surface area.
- `XL`: 1-2+ weeks, cross-cutting behavior with high regression risk.

## Ranked work items

| Rank | Work item | Size | Coupling risk | Why it is this size | Recommended phase |
|---|---|---|---|---|---|
| 1 | Docs baseline and architecture map | S | Low | Mostly writing and decision capture. | Phase 0 |
| 2 | Extract skills loader + built-in skills package | M | Medium | Multiple sources and precedence rules, but bounded runtime impact. | Phase 1 |
| 3 | Extract command loader + built-in commands package | M | Low-Med | Discovery and template wiring are isolated. | Phase 1 |
| 4 | Extract static tool families (grep/glob/AST/session) | M | Medium | Shared registration patterns; minimal lifecycle coupling. | Phase 1 |
| 5 | Define core config schema and deterministic merge pipeline | L | High | Merge precedence is a behavior contract with wide blast radius. | Phase 2 |
| 6 | Extract agent catalog + dynamic prompt builder | L | Medium-High | Depends on categories/skills/tools metadata alignment. | Phase 2 |
| 7 | Extract mcp runtime and skill-mcp manager (without OAuth) | M | Medium | Clear interfaces, but tool integration and auth fallbacks need care. | Phase 2 |
| 8 | Add OAuth layer for remote MCPs | L | Medium-High | Auth flows, token refresh, persistence, and provider quirks. | Phase 3 |
| 9 | Extract hook stack into lifecycle modules | XL | Very High | Order-sensitive behavior across before/after/transform/stop events. | Phase 3 |
| 10 | Extract background-tasking and tmux-subagent orchestration | XL | Very High | Tight lifecycle/event coupling and cleanup correctness. | Phase 4 |
| 11 | Extract Claude compatibility package | L | High | Artifact shape parity and path/source compatibility requirements. | Phase 4 |
| 12 | Build integration harness and regression fixtures | L | High | Needed to validate parity during all high-risk extractions. | Phase 2-4 |

## Risk clusters

### Cluster A: Deterministic behavior risks

- Config merge precedence drift.
- Hook order drift.
- Tool registration gating differences.

Mitigation:

- Snapshot tests for merged runtime config.
- Ordered hook registry tests by event.
- Parity checks of enabled tool names for known configs.

### Cluster B: Lifecycle and continuation risks

- Stop/resume behavior changes.
- Background task completion/cancellation mismatch.
- Recovery callbacks no longer coordinating continuation guards.

Mitigation:

- Session lifecycle integration tests with synthetic event streams.
- Resume/abort regression scenarios.
- Background task + tmux cleanup smoke tests.

### Cluster C: Compatibility parity risks

- Claude command/skill/agent loading mismatches.
- Transcript/todo artifact schema drift.
- MCP config expansion differences.

Mitigation:

- Fixture-based compatibility tests from representative `.claude` trees.
- Artifact schema validation tests.
- Explicit compat feature flags and staged rollouts.

## Suggested staffing strategy

- Keep one owner for `core` and composition to protect deterministic behavior.
- Parallelize low-coupling modules first (`skills`, `commands`, static `tools`).
- Gate all high-coupling migrations behind parity tests before merging.
