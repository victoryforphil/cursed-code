import { describe, expect, it } from "bun:test";
import { compatClaudeAgentsPlugin } from "@cursedcode/compat-claude-agents";
import { compatClaudeArtifactsPlugin } from "@cursedcode/compat-claude-artifacts";
import { compatClaudeCommandsPlugin } from "@cursedcode/compat-claude-commands";
import { compatClaudeHooksPlugin } from "@cursedcode/compat-claude-hooks";
import { compatClaudeMcpPlugin } from "@cursedcode/compat-claude-mcp";
import { compatClaudeSkillsPlugin } from "@cursedcode/compat-claude-skills";
import { composePreset } from "@cursedcode/runtime-compose";

describe("compat-claude-all", () => {
  it("composes all claude compatibility plugins", () => {
    const runtime = composePreset([
      compatClaudeCommandsPlugin(),
      compatClaudeSkillsPlugin(),
      compatClaudeAgentsPlugin(),
      compatClaudeMcpPlugin(),
      compatClaudeHooksPlugin(),
      compatClaudeArtifactsPlugin(),
    ]);

    expect(runtime.config).toHaveProperty("claudeCompatCommands", true);
    expect(runtime.config).toHaveProperty("claudeCompatArtifacts", true);
  });
});
