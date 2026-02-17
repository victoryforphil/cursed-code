import { describe, expect, it } from "bun:test";
import { agentSisyphusPlugin } from "../src/index";

describe("agent-sisyphus", () => {
  it("registers cursed-sisyphus", () => {
    expect(agentSisyphusPlugin().agents?.[0]?.id).toBe("cursed-sisyphus");
  });
});
