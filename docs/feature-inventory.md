# Feature Inventory

This document maps major behavior from upstream `oh-my-opencode` to modular targets for `cursed-code`.

Primary upstream references:

- `/Users/alex/repos/other/oh-my-opencode/src/index.ts`
- `/Users/alex/repos/other/oh-my-opencode/src/create-managers.ts`
- `/Users/alex/repos/other/oh-my-opencode/src/create-tools.ts`
- `/Users/alex/repos/other/oh-my-opencode/src/create-hooks.ts`
- `/Users/alex/repos/other/oh-my-opencode/src/plugin-interface.ts`
- `/Users/alex/repos/other/oh-my-opencode/src/plugin-config.ts`
- `/Users/alex/repos/other/oh-my-opencode/src/plugin/tool-registry.ts`
- `/Users/alex/repos/other/oh-my-opencode/src/features/`
- `/Users/alex/repos/other/oh-my-opencode/docs/features.md`
- `/Users/alex/repos/other/oh-my-opencode/docs/configurations.md`

## Composition entrypoints

- `src/index.ts`
  - Loads config, creates managers, creates tools, creates hooks, and composes plugin interface.
  - High coupling point. Module extraction should preserve call order.
- `src/create-managers.ts`
  - Wires `BackgroundManager`, `TmuxSessionManager`, `SkillMcpManager`, config handler.
  - Critical lifecycle intersection: background sessions notify tmux manager.
- `src/create-tools.ts`
  - Builds skill context and filtered tool registry.
  - Couples tools to skills, categories, and manager capabilities.
- `src/create-hooks.ts`
  - Merges session hooks, continuation hooks, and skill hooks.
  - Hook enable/disable policy and safe hook creation are centralized.
- `src/plugin-interface.ts`
  - Maps composed hooks/tools/managers into OpenCode plugin handlers.

## Core feature domains

### 1) Config loading and merge behavior

- `src/plugin-config.ts`
  - Loads user + project config with JSONC support.
  - Supports partial parsing (invalid sections skipped, others preserved).
  - Merge behavior includes additive disabled-lists and deep merge on nested sections.
- `src/plugin-handlers/*.ts`
  - Applies provider, agent, category, tool, MCP, and command config into final runtime config.

Dependencies:

- Shared schema/types in `src/config/`.
- Plugin handlers apply ordering-sensitive merges.

Porting risk:

- High. Merge precedence and ordering are behavior contracts.

### 2) Agent system

- `src/agents/*.ts`
  - Built-in agents include Sisyphus, Prometheus, Atlas, Metis, Momus, Hephaestus, Oracle, Librarian, Explore, multimodal-looker.
- `src/agents/dynamic-agent-prompt-builder.ts`
  - Generates dynamic prompt context from available agents/skills/categories.

Dependencies:

- Model/category resolution, skill availability, and permission presets.

Porting risk:

- Medium to high. Prompt generation must stay aligned with tool and category availability.

### 3) Tool system

- `src/plugin/tool-registry.ts`
  - Registers built-in tool families and feature-gated tools.
  - Adds delegation (`task`, `call_omo_agent`), background output/cancel, skills, slash commands, LSP/grep/glob/AST, session tools, interactive bash.
- `src/tools/index.ts`
  - Exposes tool factory modules.

Dependencies:

- Managers (`backgroundManager`, `tmuxSessionManager`, `skillMcpManager`).
- Skill context and category metadata.

Porting risk:

- Medium. Registration order and gating flags can change behavior subtly.

### 4) Hook system

- `src/plugin/hooks/create-session-hooks.ts`
  - Session/continuation/recovery/notification hooks.
- `src/plugin/hooks/create-tool-guard-hooks.ts`
  - Tool guardrails, output truncation, directory context injectors, file write protections.
- `src/plugin/hooks/create-transform-hooks.ts`
  - Claude hook bridge, keyword detector, context transform, thinking block validator.
- `src/plugin/hooks/create-continuation-hooks.ts`
  - Atlas/continuation/babysitting/compaction-related hooks.

Dependencies:

- Background manager, session recovery callbacks, config flags, OpenCode version checks.

Porting risk:

- High. Hook order and event routing are contract-level behavior.

### 5) Background execution and tmux orchestration

- `src/features/background-agent/`
  - Background tasks, state tracking, completion notifications, cancellation.
- `src/features/tmux-subagent/`
  - Pane/session lifecycle management for background and delegated sessions.
- `src/tools/interactive-bash`
  - Interactive tmux-based terminal workflow.

Dependencies:

- Session events, parent/child session IDs, cleanup callbacks.

Porting risk:

- High. Lifecycle coupling across managers/tools/hooks.

### 6) Skills and skill-embedded MCP

- `src/features/opencode-skill-loader/`
  - Merges skill sources (project/user/Claude-compatible locations and remote sources).
- `src/features/builtin-skills/`
  - Built-in skill definitions.
- `src/features/skill-mcp-manager/`
  - Lifecycle and invocation for skill-defined MCP servers.
- `src/tools/skill.ts`, `src/tools/skill-mcp.ts`
  - Runtime skill execution and MCP invocation.

Dependencies:

- Config flags for disabled skills and provider selection (for browser automation).

Porting risk:

- Medium. Mostly modular, but interacts with tools and dynamic agent prompts.

### 7) Command system

- `src/features/builtin-commands/`
  - Built-in slash command templates.
- `src/tools/slashcommand`
  - Runtime command discovery and invocation.

Dependencies:

- Skill context for command template behavior.

Porting risk:

- Low to medium.

### 8) Claude Code compatibility

- `src/features/claude-code-command-loader/`
- `src/features/claude-code-agent-loader/`
- `src/features/claude-code-mcp-loader/`
- `src/features/claude-code-plugin-loader/`
- `src/features/claude-code-session-state/`
- `src/features/claude-tasks/`
- Hook bridge in `create-transform-hooks.ts` (`createClaudeCodeHooksHook`).

Dependencies:

- File locations under `.claude/`, transcript/todo artifact conventions, MCP config shape compatibility.

Porting risk:

- High for fidelity features, medium for partial compatibility.

### 9) Context injection and message transforms

- `src/features/context-injector/`
- `src/features/hook-message-injector/`
- Directory injectors in tool guard hooks.

Dependencies:

- File read operations, session message transform pipeline.

Porting risk:

- Medium.

### 10) OAuth for remote MCP servers

- `src/features/mcp-oauth/`
  - OAuth flows, token storage/refresh, provider discovery.

Dependencies:

- Skill MCP metadata and auth callbacks.

Porting risk:

- Medium to high depending on scope retained.

## Coupling hotspots to preserve

- Hook ordering across `tool.execute.before`, `tool.execute.after`, stop hooks, and transform hooks.
- Background manager callbacks into tmux session manager for child session visibility and cleanup.
- Config precedence and deterministic merge order across providers, agents, tools, MCPs, and commands.
- Continuation stack behavior: `todo-continuation-enforcer`, `stop-continuation-guard`, `atlas`, recovery hooks.
- Compatibility behavior for transcript/todo/storage backends and expected artifact shapes.

## Initial modularization candidates

- Low-coupling first:
  - skills loader and built-in skills
  - command loader and built-in commands
  - static tool families (grep/glob/AST/session)
- Medium-coupling second:
  - agent package and prompt builder
  - configurable tool registry
- High-coupling last:
  - hook stack extraction
  - background + tmux lifecycle package
  - compatibility package with artifact parity guarantees
