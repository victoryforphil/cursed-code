import { describe, expect, it } from "bun:test";
import { agentOraclePlugin } from "../src/index";

describe("agent-oracle", () => {
  it("registers cursed-oracle", () => {
    expect(agentOraclePlugin().agents?.[0]?.id).toBe("cursed-oracle");
  });
});
