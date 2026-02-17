import { describe, expect, it } from "bun:test";
import { toolsInteractiveShellPlugin } from "../src/index";

describe("tools-interactive-shell", () => {
  it("registers cursed_interactive_bash", () => {
    expect(toolsInteractiveShellPlugin().tools?.[0]?.id).toBe("cursed_interactive_bash");
  });
});
