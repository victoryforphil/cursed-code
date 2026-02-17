# MVP 1 Risks and Open Questions

## Active risks

### 1) Tool ID collisions

- Risk: collisions with OpenCode built-ins or third-party plugins.
- Known high-risk upstream IDs:
  - `edit`, `task`, `grep`, `glob`, `slashcommand`, `skill`, `skill_mcp`, `interactive_bash`,
  - `session_list`, `session_read`, `session_search`, `session_info`,
  - `task_create`, `task_get`, `task_list`, `task_update`.
- Mitigation:
  - default prefixed tool IDs (`cursed_*`),
  - compose-time duplicate detection,
  - opt-in alias plugin only,
  - duplicate ID failures include plugin source attribution,
  - snapshot checks for default and compat ID export sets.

### 2) Hook ordering drift

- Risk: changed order alters behavior in continuation/recovery flows.
- Mitigation:
  - explicit slot model,
  - deterministic sort,
  - event-level order tests for before/after/chat/transform pipelines.

### 3) Lifecycle coupling regressions

- Risk: breakage between background manager, tmux manager, and continuation hooks.
- Mitigation:
  - typed event contracts in core,
  - integration tests for stop/resume/recover/cancel paths.

### 4) Config precedence drift

- Risk: plugin config merges produce non-upstream behavior.
- Mitigation:
  - precedence contract in core,
  - snapshot fixtures for representative configs.

### 5) Compatibility artifact drift

- Risk: Claude compat transcript/todo/session shapes diverge.
- Mitigation:
  - fixture corpus,
  - schema validators,
  - explicit compatibility status in parity matrix.

### 6) Monorepo graph drift

- Risk: Moon project map and package graph become inconsistent.
- Mitigation:
  - explicit project map validation script,
  - CI check to fail on drift.

### 7) Metadata consumption ordering

- Risk: one-shot metadata consumption in after-tool pipelines can cause nondeterministic output on retries.
- Mitigation:
  - define consume/apply ordering contract in core,
  - add retry fixtures that assert stable title/metadata behavior.

### 8) Hidden non-hook side effects

- Risk: lifecycle control actions outside hook registration (start/stop/cancel) drift from hook parity.
- Mitigation:
  - document non-hook phases as first-class contracts,
  - add regression tests that validate side effects after chat/tool pipelines.

### 9) Shared payload overwrite drift

- Risk: independent handlers overwrite shared fields (`args`, `parts`, `title`, `metadata`, `message.variant`) silently.
- Mitigation:
  - document event-level precedence,
  - add event snapshots for before/after/chat/transform phases.

### 10) Transform observability mismatch

- Risk: monitoring/truncation can run before final output injections, producing mismatch between measured and emitted payloads.
- Mitigation:
  - pin transform stage order in tests,
  - add payload-size assertions at final emit stage.

### 11) Output shape guard drift

- Risk: narrow shape checks for lifecycle triggers can silently disable continuation behavior when output shape changes.
- Mitigation:
  - add shape-contract fixtures,
  - fail fast on unsupported payload shapes in compatibility-critical handlers.

### 12) Dual command path divergence

- Risk: slash-command and chat-template command handling diverge over time.
- Mitigation:
  - shared parser contract tests,
  - paired fixtures for slash and template invocation paths.

## Open questions

- Package release policy:
  - fixed versioning vs independent package versioning.
- Preset policy:
  - exact package list for minimal/default/full presets.
- Compatibility depth:
  - which legacy alias names to support and for how long.
- Alias support duration:
  - support window for unprefixed aliases after MVP 1 release.
- Runtime docs:
  - whether to expose a machine-readable plugin graph dump for debugging.

## Decision queue

- Decide release strategy before Stage 7.
- Decide alias deprecation policy before Stage 6 completion.
- Decide parity gate strictness (`exact` required or `compatible` allowed for selected rows) before Stage 7.
