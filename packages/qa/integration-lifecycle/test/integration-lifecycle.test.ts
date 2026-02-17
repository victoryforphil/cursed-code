import { describe, expect, it } from "bun:test";
import { bgTasksPlugin } from "@cursedcode/bg-tasks";
import { hooksContinuationPlugin } from "@cursedcode/hooks-continuation";
import { hooksSessionPlugin } from "@cursedcode/hooks-session";
import { composePreset } from "@cursedcode/runtime-compose";
import { tmuxSubagentsPlugin } from "@cursedcode/tmux-subagents";

describe("integration-lifecycle", () => {
  it("composes background + tmux + continuation stack", () => {
    const runtime = composePreset([
      bgTasksPlugin(),
      tmuxSubagentsPlugin(),
      hooksSessionPlugin(),
      hooksContinuationPlugin(),
    ]);
    expect(runtime.config).toHaveProperty("tmuxIntegration", true);
    expect(runtime.tools.some((tool) => tool.id === "cursed_background_cancel")).toBeTrue();
  });
});
