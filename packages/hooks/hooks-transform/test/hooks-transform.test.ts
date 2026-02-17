import { describe, expect, it } from "bun:test";
import {
  applyTransformPipeline,
  defaultTransformSteps,
  hooksTransformPlugin,
} from "../src/index";

describe("hooks-transform", () => {
  it("registers transform hooks", () => {
    expect(hooksTransformPlugin().hooks?.map((hook) => hook.id)).toEqual([
      "hooks-transform-context-inject",
      "hooks-transform-validator",
    ]);
  });

  it("runs default pipeline in deterministic order", () => {
    const result = applyTransformPipeline(
      { text: "payload", metadata: {} },
      defaultTransformSteps(),
    );

    expect(result.text).toBe("[ctx] payload");
    expect(result.metadata).toEqual({
      contextInjected: true,
      validated: true,
    });
  });
});
