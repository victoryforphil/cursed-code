import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function agentLibrarianPlugin(): CursePlugin {
  return createPlugin({
    name: "agent-librarian",
    type: "agent",
    agents: [{ id: "cursed-librarian", name: "Librarian", description: "Knowledge and docs specialist.", model: "claude-sonnet" }],
  });
}
