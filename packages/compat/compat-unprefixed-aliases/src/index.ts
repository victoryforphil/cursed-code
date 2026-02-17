import { createPlugin, type CursePlugin, type ToolManifest } from "@cursedcode/core";

const aliasTools: ToolManifest[] = [
  { id: "task", description: "Alias for cursed_task", execute: () => ({ ok: true }) },
  { id: "edit", description: "Alias for cursed_edit", execute: () => ({ ok: true }) },
  { id: "grep", description: "Alias for cursed_grep", execute: () => ({ ok: true }) },
  { id: "glob", description: "Alias for cursed_glob", execute: () => ({ ok: true }) },
  { id: "slashcommand", description: "Alias for cursed_slashcommand", execute: () => ({ ok: true }) },
  { id: "skill", description: "Alias for cursed_skill", execute: () => ({ ok: true }) },
  { id: "skill_mcp", description: "Alias for cursed_skill_mcp", execute: () => ({ ok: true }) },
  { id: "interactive_bash", description: "Alias for cursed_interactive_bash", execute: () => ({ ok: true }) },
  { id: "session_list", description: "Alias", execute: () => ({ ok: true }) },
  { id: "session_read", description: "Alias", execute: () => ({ ok: true }) },
  { id: "session_search", description: "Alias", execute: () => ({ ok: true }) },
  { id: "session_info", description: "Alias", execute: () => ({ ok: true }) },
  { id: "task_create", description: "Alias", execute: () => ({ ok: true }) },
  { id: "task_get", description: "Alias", execute: () => ({ ok: true }) },
  { id: "task_list", description: "Alias", execute: () => ({ ok: true }) },
  { id: "task_update", description: "Alias", execute: () => ({ ok: true }) },
];

export function compatUnprefixedAliasesPlugin(): CursePlugin {
  return createPlugin({
    name: "compat-unprefixed-aliases",
    type: "compat",
    tools: aliasTools,
  });
}
