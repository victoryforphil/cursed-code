import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function agentMomusPlugin(): CursePlugin {
  return createPlugin({
    name: "agent-momus",
    type: "agent",
    agents: [{ id: "cursed-momus", name: "Momus", description: "Critique and review specialist.", model: "claude-sonnet" }],
  });
}
