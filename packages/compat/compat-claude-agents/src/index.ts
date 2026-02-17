import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function compatClaudeAgentsPlugin(): CursePlugin {
  return createPlugin({
    name: "compat-claude-agents",
    type: "compat",
    config: [{ source: "compat-claude-agents", precedence: 72, value: { claudeCompatAgents: true } }],
  });
}
