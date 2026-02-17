import { describe, expect, it } from "bun:test";
import { hooksGuardPlugin } from "../src/index";

describe("hooks-guard", () => {
  it("registers before/after guard hooks", () => {
    expect(hooksGuardPlugin().hooks?.length).toBe(2);
  });
});
