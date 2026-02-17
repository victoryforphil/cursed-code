import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function agentMetisPlugin(): CursePlugin {
  return createPlugin({
    name: "agent-metis",
    type: "agent",
    agents: [{ id: "cursed-metis", name: "Metis", description: "Reasoning and synthesis specialist.", model: "claude-sonnet" }],
  });
}
