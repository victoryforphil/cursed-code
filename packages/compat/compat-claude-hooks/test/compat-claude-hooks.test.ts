import { describe, expect, it } from "bun:test";
import { compatClaudeHooksPlugin } from "../src/index";

describe("compat-claude-hooks", () => {
  it("publishes hooks compatibility flag", () => {
    expect(compatClaudeHooksPlugin().config?.[0]?.value).toEqual({ claudeCompatHooks: true });
  });
});
