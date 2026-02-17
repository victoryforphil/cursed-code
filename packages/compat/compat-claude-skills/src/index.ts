import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function compatClaudeSkillsPlugin(): CursePlugin {
  return createPlugin({
    name: "compat-claude-skills",
    type: "compat",
    config: [{ source: "compat-claude-skills", precedence: 71, value: { claudeCompatSkills: true } }],
  });
}
