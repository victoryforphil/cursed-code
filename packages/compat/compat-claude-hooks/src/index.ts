import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function compatClaudeHooksPlugin(): CursePlugin {
  return createPlugin({
    name: "compat-claude-hooks",
    type: "compat",
    config: [{ source: "compat-claude-hooks", precedence: 74, value: { claudeCompatHooks: true } }],
  });
}
