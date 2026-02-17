import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function mcpPackDefaultPlugin(): CursePlugin {
  return createPlugin({
    name: "mcp-pack-default",
    type: "feature",
    config: [
      {
        source: "mcp-pack-default",
        precedence: 58,
        value: { mcpServers: ["websearch", "context7", "grep_app"] },
      },
    ],
  });
}
