import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function agentPrometheusPlugin(): CursePlugin {
  return createPlugin({
    name: "agent-prometheus",
    type: "agent",
    agents: [{ id: "cursed-prometheus", name: "Prometheus", description: "Planning and decomposition specialist.", model: "claude-sonnet" }],
  });
}
