import { describe, expect, it } from "bun:test";
import { skillRuntimePlugin } from "../src/index";

describe("skill-runtime", () => {
  it("registers cursed_skill tool", () => {
    expect(skillRuntimePlugin().tools?.[0]?.id).toBe("cursed_skill");
  });
});
