# Migration from oh-my-opencode

This guide describes how to move from monolithic `oh-my-opencode` usage to modular `cursed-code` packages.

## Key runtime naming differences

- Agent IDs use `cursed-` prefixes.
- Tool IDs use `cursed_` prefixes.
- Unprefixed aliases are available only with `@cursedcode/compat-unprefixed-aliases`.

## Preset mapping

- Minimal migration path: `@cursedcode/preset-minimal`
- Default migration path: `@cursedcode/preset-default`
- Full migration path: `@cursedcode/preset-full`

## Step-by-step

1. Start with `@cursedcode/preset-default` to get skills, commands, and static tools.
2. Add per-agent packages needed by your workflows.
3. Add lifecycle packs (`@cursedcode/bg-tasks`, `@cursedcode/tmux-subagents`, `@cursedcode/hooks-*`) for continuation and background workflows.
4. Add compatibility packages (`@cursedcode/compat-claude-*`) only for required compatibility scope.
5. Enable `@cursedcode/compat-unprefixed-aliases` only when legacy unprefixed tool names are required.

## Verification

- Run parity checks: `moon run parity:test`
- Run preset checks: `moon run preset_minimal:test`, `moon run preset_default:test`, `moon run preset_full:test`
