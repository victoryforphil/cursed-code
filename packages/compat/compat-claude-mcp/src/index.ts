import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function compatClaudeMcpPlugin(): CursePlugin {
  return createPlugin({
    name: "compat-claude-mcp",
    type: "compat",
    config: [{ source: "compat-claude-mcp", precedence: 73, value: { claudeCompatMcp: true } }],
  });
}
