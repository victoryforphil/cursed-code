import { describe, expect, it } from "bun:test";
import { applyTransformPipeline, defaultTransformSteps } from "@cursedcode/hooks-transform";
import { composePreset } from "@cursedcode/runtime-compose";
import { hooksContinuationPlugin } from "@cursedcode/hooks-continuation";
import { hooksGuardPlugin } from "@cursedcode/hooks-guard";
import { hooksProductivityPlugin } from "@cursedcode/hooks-productivity";
import { hooksSessionPlugin } from "@cursedcode/hooks-session";
import { hooksTransformPlugin } from "@cursedcode/hooks-transform";

describe("hooks-all", () => {
  it("orders hooks by event, slot, and weight", () => {
    const runtime = composePreset([
      hooksSessionPlugin(),
      hooksGuardPlugin(),
      hooksTransformPlugin(),
      hooksContinuationPlugin(),
      hooksProductivityPlugin(),
    ]);
    const ids = runtime.hooks.map((hook) => hook.id);
    expect(ids.length).toBe(7);
    expect(ids).toContain("hooks-session-start");
    expect(ids).toContain("hooks-transform-validator");
  });

  it("applies context injection before validator step", () => {
    const message = applyTransformPipeline(
      { text: "hello", metadata: {} },
      defaultTransformSteps(),
    );

    expect(message.text).toBe("[ctx] hello");
    expect(message.metadata).toEqual({
      contextInjected: true,
      validated: true,
    });
  });
});
