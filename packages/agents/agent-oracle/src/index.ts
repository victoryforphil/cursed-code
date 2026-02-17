import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function agentOraclePlugin(): CursePlugin {
  return createPlugin({
    name: "agent-oracle",
    type: "agent",
    agents: [{ id: "cursed-oracle", name: "Oracle", description: "Prediction and risk surfacing specialist.", model: "claude-sonnet" }],
  });
}
