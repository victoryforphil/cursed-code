import { describe, expect, it } from "bun:test";
import { hooksTransformPlugin } from "../src/index";

describe("hooks-transform", () => {
  it("registers transform hooks", () => {
    expect(hooksTransformPlugin().hooks?.map((hook) => hook.id)).toEqual([
      "hooks-transform-context-inject",
      "hooks-transform-validator",
    ]);
  });
});
