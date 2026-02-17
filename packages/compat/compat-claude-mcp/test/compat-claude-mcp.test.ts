import { describe, expect, it } from "bun:test";
import { compatClaudeMcpPlugin } from "../src/index";

describe("compat-claude-mcp", () => {
  it("publishes mcp compatibility flag", () => {
    expect(compatClaudeMcpPlugin().config?.[0]?.value).toEqual({ claudeCompatMcp: true });
  });
});
