import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function agentMultimodalLookerPlugin(): CursePlugin {
  return createPlugin({
    name: "agent-multimodal-looker",
    type: "agent",
    agents: [{ id: "cursed-multimodal-looker", name: "Multimodal Looker", description: "Image and multimodal analysis specialist.", model: "claude-sonnet" }],
  });
}
