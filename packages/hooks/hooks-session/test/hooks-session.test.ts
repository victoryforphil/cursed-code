import { describe, expect, it } from "bun:test";
import { hooksSessionPlugin } from "../src/index";

describe("hooks-session", () => {
  it("registers session hook", () => {
    expect(hooksSessionPlugin().hooks?.[0]?.id).toBe("hooks-session-start");
  });
});
