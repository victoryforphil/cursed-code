import { describe, expect, it } from "bun:test";
import { hooksContinuationPlugin } from "../src/index";

describe("hooks-continuation", () => {
  it("registers continuation guard hook", () => {
    expect(hooksContinuationPlugin().hooks?.[0]?.id).toBe("hooks-continuation-guard");
  });
});
