import { describe, expect, it } from "bun:test";
import { composeMinimalPreset } from "../src/index";

describe("preset-minimal", () => {
  it("composes a minimal runtime", () => {
    const runtime = composeMinimalPreset();
    expect(runtime.config).toEqual({ preset: "minimal" });
  });
});
