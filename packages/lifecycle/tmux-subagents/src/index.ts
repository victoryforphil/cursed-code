import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function tmuxSubagentsPlugin(): CursePlugin {
  return createPlugin({
    name: "tmux-subagents",
    type: "feature",
    config: [
      { source: "tmux-subagents", precedence: 45, value: { tmuxIntegration: true } },
    ],
  });
}
