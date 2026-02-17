import { describe, expect, it } from "bun:test";
import { composeDefaultPreset } from "../src/index";

describe("preset-default", () => {
  it("composes search/ast/session/skill/command tools", () => {
    const runtime = composeDefaultPreset();
    const toolIds = runtime.tools.map((tool) => tool.id).sort();
    expect(toolIds).toContain("cursed_grep");
    expect(toolIds).toContain("cursed_slashcommand");
    expect(toolIds).toContain("cursed_skill");
  });
});
