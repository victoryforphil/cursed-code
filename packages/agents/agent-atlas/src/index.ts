import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function agentAtlasPlugin(): CursePlugin {
  return createPlugin({
    name: "agent-atlas",
    type: "agent",
    agents: [{ id: "cursed-atlas", name: "Atlas", description: "Continuation and lifecycle guardian.", model: "claude-sonnet" }],
  });
}
