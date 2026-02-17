# MVP 1 Parity Matrix

Legend:

- `exact`: intended behavior matches upstream.
- `compatible`: behavior differs internally but user-level outcome is equivalent.
- `intentional deviation`: deliberate change with documented rationale.

Status:

- `not started`
- `in progress`
- `validated`

## Feature matrix

| Feature area | Upstream reference | Target plugin(s) | Parity target | Status | Verification |
|---|---|---|---|---|---|
| Agent orchestration (main + specialists) | README Features + `src/agents/*` | `@cursedcode/agent-*`, `@cursedcode/runtime-compose` | exact | validated | `moon run agents_all:test` |
| Model/category resolution precedence | Config docs + `src/plugin-handlers/*` | `@cursedcode/core`, `@cursedcode/runtime-compose` | exact | in progress | model/category resolution fixtures |
| Background task delegation | README Features + `src/features/background-agent/*` | `@cursedcode/bg-tasks` | exact | in progress | `moon run integration_lifecycle:test` |
| tmux subagent + interactive terminal orchestration | README Features + `src/features/tmux-subagent/*`, `src/tools/interactive-bash/*` | `@cursedcode/tmux-subagents`, `@cursedcode/tools-interactive-shell` | exact | in progress | `moon run integration_lifecycle:test` |
| LSP toolset | README Features + `src/tools/lsp/*` | `@cursedcode/tools-lsp` | compatible | not started | tool contract tests |
| AST tools | README Features + `src/tools/ast-grep/*` | `@cursedcode/tools-ast` | exact | validated | `moon run tools_static:test` |
| Grep/Glob tools | README Features + `src/tools/grep/*`, `src/tools/glob/*` | `@cursedcode/tools-search` | exact | validated | `moon run tools_static:test` |
| Session tools | README Features + `src/tools/session-manager/*` | `@cursedcode/tools-session` | exact | validated | `moon run tools_static:test` |
| Skill loading and execution | README Config + `src/features/opencode-skill-loader/*`, `src/tools/skill/*` | `@cursedcode/skill-loader-*`, `@cursedcode/skill-runtime` | exact | validated | `moon run preset_default:test` |
| Skill MCP runtime | README Features + `src/features/skill-mcp-manager/*`, `src/tools/skill-mcp/*` | `@cursedcode/skill-mcp-runtime` | exact | validated | `moon run preset_default:test` |
| MCP OAuth and auth lifecycle | README Features + `src/features/mcp-oauth/*` | `@cursedcode/mcp-oauth` | compatible | validated | `moon run mcp_oauth:test` |
| Built-in commands + slashcommand | README Features + `src/features/builtin-commands/*`, `src/tools/slashcommand/*` | `@cursedcode/command-*`, `@cursedcode/tools-slashcommand` | exact | validated | `moon run preset_default:test` |
| Context injection and transforms | README Features + `src/features/context-injector/*`, `src/plugin/messages-transform.ts` | `@cursedcode/hooks-transform`, `@cursedcode/extra-context-injection` | exact | in progress | `moon run hooks_all:test` |
| Hook lifecycle stack (session/guard/transform/continuation/productivity) | README Features + `src/plugin/hooks/*`, `src/plugin/tool-execute-before.ts`, `src/plugin/tool-execute-after.ts`, `src/plugin/chat-message.ts` | `@cursedcode/core`, `@cursedcode/hooks-*` | exact | validated | `moon run hooks_all:test` |
| Claude compatibility (commands/skills/agents/MCP/hooks) | README Features + `src/features/claude-code-*` | `@cursedcode/compat-claude-*` | compatible | validated | `moon run compat_claude_all:test` |
| Built-in MCPs (websearch/context7/grep_app) | README Features + MCP config/loader paths | `@cursedcode/mcp-pack-default` | compatible | validated | `moon run preset_default:test` |
| Config locations and JSONC support | README Config + `src/plugin-config.ts` | `@cursedcode/core` | exact | not started | config parser tests |
| Deterministic config merge precedence | `src/plugin-handlers/*` | `@cursedcode/core`, `@cursedcode/runtime-compose` | exact | validated | `moon run core:test` |
| Hook ordering contract | `src/plugin/tool-execute-before.ts`, `src/plugin/tool-execute-after.ts`, `src/plugin/chat-message.ts`, `src/plugin/messages-transform.ts` | `@cursedcode/core`, `@cursedcode/hooks-*` | exact | validated | `moon run hooks_all:test` |
| Prefixed runtime IDs | cursed-code design decision | all runtime plugins | intentional deviation | validated | ID registry validation |
| Unprefixed alias support (opt-in) | cursed-code compat decision | `@cursedcode/compat-unprefixed-aliases` | intentional deviation | validated | alias conflict tests |

## Notes

- Keep this matrix updated at each stage completion.
- Any `intentional deviation` row requires a rationale note in PR/commit messages and stage summary.
