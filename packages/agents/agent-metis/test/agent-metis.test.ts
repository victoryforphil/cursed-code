import { describe, expect, it } from "bun:test";
import { agentMetisPlugin } from "../src/index";

describe("agent-metis", () => {
  it("registers cursed-metis", () => {
    expect(agentMetisPlugin().agents?.[0]?.id).toBe("cursed-metis");
  });
});
