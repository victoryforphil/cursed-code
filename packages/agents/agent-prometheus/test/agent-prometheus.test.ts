import { describe, expect, it } from "bun:test";
import { agentPrometheusPlugin } from "../src/index";

describe("agent-prometheus", () => {
  it("registers cursed-prometheus", () => {
    expect(agentPrometheusPlugin().agents?.[0]?.id).toBe("cursed-prometheus");
  });
});
