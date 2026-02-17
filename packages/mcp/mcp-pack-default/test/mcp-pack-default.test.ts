import { describe, expect, it } from "bun:test";
import { mcpPackDefaultPlugin } from "../src/index";

describe("mcp-pack-default", () => {
  it("exports default MCP server config", () => {
    expect(mcpPackDefaultPlugin().config?.[0]?.value).toEqual({
      mcpServers: ["websearch", "context7", "grep_app"],
    });
  });
});
