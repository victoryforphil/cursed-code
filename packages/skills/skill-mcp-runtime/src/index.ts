import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function skillMcpRuntimePlugin(): CursePlugin {
  return createPlugin({
    name: "skill-mcp-runtime",
    type: "feature",
    tools: [
      {
        id: "cursed_skill_mcp",
        description: "Invoke a skill-provided MCP capability.",
        execute: ({ server }) => ({ ok: true, server }),
      },
    ],
  });
}
