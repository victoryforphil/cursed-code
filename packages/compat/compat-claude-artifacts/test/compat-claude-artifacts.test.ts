import { describe, expect, it } from "bun:test";
import { compatClaudeArtifactsPlugin } from "../src/index";

describe("compat-claude-artifacts", () => {
  it("publishes artifact compatibility flag", () => {
    expect(compatClaudeArtifactsPlugin().config?.[0]?.value).toEqual({ claudeCompatArtifacts: true });
  });
});
