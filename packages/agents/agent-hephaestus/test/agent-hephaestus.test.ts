import { describe, expect, it } from "bun:test";
import { agentHephaestusPlugin } from "../src/index";

describe("agent-hephaestus", () => {
  it("registers cursed-hephaestus", () => {
    expect(agentHephaestusPlugin().agents?.[0]?.id).toBe("cursed-hephaestus");
  });
});
