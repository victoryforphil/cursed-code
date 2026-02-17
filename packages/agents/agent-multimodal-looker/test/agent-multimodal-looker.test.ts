import { describe, expect, it } from "bun:test";
import { agentMultimodalLookerPlugin } from "../src/index";

describe("agent-multimodal-looker", () => {
  it("registers cursed-multimodal-looker", () => {
    expect(agentMultimodalLookerPlugin().agents?.[0]?.id).toBe("cursed-multimodal-looker");
  });
});
