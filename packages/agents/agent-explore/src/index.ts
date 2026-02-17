import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function agentExplorePlugin(): CursePlugin {
  return createPlugin({
    name: "agent-explore",
    type: "agent",
    agents: [{ id: "cursed-explore", name: "Explore", description: "Fast codebase exploration specialist.", model: "claude-sonnet" }],
  });
}
