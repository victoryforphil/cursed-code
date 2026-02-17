import { describe, expect, it } from "bun:test";
import { composeFullPreset } from "../src/index";

describe("preset-full", () => {
  it("extends default with interactive shell", () => {
    const runtime = composeFullPreset();
    expect(runtime.tools.some((tool) => tool.id === "cursed_interactive_bash")).toBeTrue();
  });
});
