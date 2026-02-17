# Presets

`cursed-code` ships with three preset packages.

## `@cursedcode/preset-minimal`

- Contains only baseline runtime config.
- Best for highly custom deployments.

## `@cursedcode/preset-default`

- Includes low-coupling MVP modules:
  - skill loader/runtime,
  - command loader + builtin command pack,
  - static search/ast/session tools.

## `@cursedcode/preset-full`

- Extends default with interactive shell support.
- Intended for local power users and tmux-heavy workflows.
