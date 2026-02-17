import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function compatClaudeArtifactsPlugin(): CursePlugin {
  return createPlugin({
    name: "compat-claude-artifacts",
    type: "compat",
    config: [{ source: "compat-claude-artifacts", precedence: 75, value: { claudeCompatArtifacts: true } }],
  });
}
