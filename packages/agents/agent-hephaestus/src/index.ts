import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function agentHephaestusPlugin(): CursePlugin {
  return createPlugin({
    name: "agent-hephaestus",
    type: "agent",
    agents: [{ id: "cursed-hephaestus", name: "Hephaestus", description: "Builder and implementation specialist.", model: "claude-sonnet" }],
  });
}
