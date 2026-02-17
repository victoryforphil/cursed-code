import { describe, expect, it } from "bun:test";
import { skillMcpRuntimePlugin } from "../src/index";

describe("skill-mcp-runtime", () => {
  it("registers cursed_skill_mcp", () => {
    expect(skillMcpRuntimePlugin().tools?.[0]?.id).toBe("cursed_skill_mcp");
  });
});
