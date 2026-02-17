import { describe, expect, it } from "bun:test";
import { compatClaudeAgentsPlugin } from "../src/index";

describe("compat-claude-agents", () => {
  it("publishes agent compatibility flag", () => {
    expect(compatClaudeAgentsPlugin().config?.[0]?.value).toEqual({ claudeCompatAgents: true });
  });
});
