import { describe, expect, it } from "bun:test";
import { agentMomusPlugin } from "../src/index";

describe("agent-momus", () => {
  it("registers cursed-momus", () => {
    expect(agentMomusPlugin().agents?.[0]?.id).toBe("cursed-momus");
  });
});
