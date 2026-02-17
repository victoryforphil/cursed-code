import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function compatClaudeCommandsPlugin(): CursePlugin {
  return createPlugin({
    name: "compat-claude-commands",
    type: "compat",
    config: [{ source: "compat-claude-commands", precedence: 70, value: { claudeCompatCommands: true } }],
  });
}
