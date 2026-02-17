import { describe, expect, it } from "bun:test";
import { toolsSessionPlugin } from "../src/index";

describe("tools-session", () => {
  it("registers session tools", () => {
    expect(toolsSessionPlugin().tools?.length).toBe(4);
  });
});
