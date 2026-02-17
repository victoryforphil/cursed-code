import { describe, expect, it } from "bun:test";
import { compatClaudeSkillsPlugin } from "../src/index";

describe("compat-claude-skills", () => {
  it("publishes skills compatibility flag", () => {
    expect(compatClaudeSkillsPlugin().config?.[0]?.value).toEqual({ claudeCompatSkills: true });
  });
});
