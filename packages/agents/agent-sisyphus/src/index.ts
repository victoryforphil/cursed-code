import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function agentSisyphusPlugin(): CursePlugin {
  return createPlugin({
    name: "agent-sisyphus",
    type: "agent",
    agents: [
      {
        id: "cursed-sisyphus",
        name: "Sisyphus",
        description: "Generalist primary coding agent.",
        model: "claude-sonnet",
      },
    ],
  });
}
