# cursed-code

`cursed-code` is a modular, pick-what-you-need plugin set for OpenCode.

You can start small (just a preset), then add only the packages you care about.

## Quick start

1) Install a preset package (or individual packages)

```bash
bun add @cursedcode/preset-default
```

2) Add it to your OpenCode config

```jsonc
{
  "plugin": [
    "@cursedcode/preset-default"
  ]
}
```

3) Add extra modules when needed

```bash
bun add @cursedcode/agent-explore @cursedcode/tools-search
```

```jsonc
{
  "plugin": [
    "@cursedcode/preset-default",
    "@cursedcode/agent-explore",
    "@cursedcode/tools-search"
  ]
}
```

## Package naming rules

- npm scope: `@cursedcode/*`
- agent IDs: `cursed-*`
- tool IDs: `cursed_*`
- default behavior: prefixed IDs only
- legacy unprefixed aliases: opt-in via `@cursedcode/compat-unprefixed-aliases`

## What to install

- `@cursedcode/preset-minimal`: bare minimum baseline
- `@cursedcode/preset-default`: best default (skills + commands + static tools + MCP defaults)
- `@cursedcode/preset-full`: default + interactive shell tooling

Common add-ons:

- `@cursedcode/agent-*`: add individual specialist agents
- `@cursedcode/tools-search`: `cursed_grep`, `cursed_glob`
- `@cursedcode/tools-ast`: AST search/replace tools
- `@cursedcode/tools-session`: session list/read/search/info
- `@cursedcode/bg-tasks`: background output/cancel tools
- `@cursedcode/tmux-subagents`: tmux orchestration support
- `@cursedcode/compat-claude-*`: Claude compatibility layers
- `@cursedcode/mcp-oauth`: OAuth support for remote MCP servers

## Config examples

Default preset + one agent:

```jsonc
{
  "plugin": [
    "@cursedcode/preset-default",
    "@cursedcode/agent-sisyphus"
  ]
}
```

Compatibility mode (unprefixed aliases enabled):

```jsonc
{
  "plugin": [
    "@cursedcode/preset-default",
    "@cursedcode/compat-unprefixed-aliases"
  ]
}
```

## Local workspace commands

- `bun install`
- `bun scripts/validate_workspace.sh.ts`
- `moon :check`
- `moon :test`

## More docs

- `LLMS.txt`
- `TESTING.md`
- `docs/presets.md`
- `docs/migration-from-oh-my-opencode.md`
- `docs/release-checklist.md`
- `docs/plans/mvp_1/09-parity-matrix.md`
