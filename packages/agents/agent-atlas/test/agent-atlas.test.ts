import { describe, expect, it } from "bun:test";
import { agentAtlasPlugin } from "../src/index";

describe("agent-atlas", () => {
  it("registers cursed-atlas", () => {
    expect(agentAtlasPlugin().agents?.[0]?.id).toBe("cursed-atlas");
  });
});
