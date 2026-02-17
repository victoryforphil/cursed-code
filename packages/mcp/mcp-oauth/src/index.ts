import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function mcpOauthPlugin(): CursePlugin {
  return createPlugin({
    name: "mcp-oauth",
    type: "feature",
    config: [{ source: "mcp-oauth", precedence: 60, value: { mcpOauth: { enabled: true } } }],
  });
}
