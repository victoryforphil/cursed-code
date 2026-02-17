import { describe, expect, it } from "bun:test";
import { compatClaudeCommandsPlugin } from "../src/index";

describe("compat-claude-commands", () => {
  it("publishes command compatibility flag", () => {
    expect(compatClaudeCommandsPlugin().config?.[0]?.value).toEqual({ claudeCompatCommands: true });
  });
});
