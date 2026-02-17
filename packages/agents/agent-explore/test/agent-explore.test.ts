import { describe, expect, it } from "bun:test";
import { agentExplorePlugin } from "../src/index";

describe("agent-explore", () => {
  it("registers cursed-explore", () => {
    expect(agentExplorePlugin().agents?.[0]?.id).toBe("cursed-explore");
  });
});
