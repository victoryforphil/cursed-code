import { describe, expect, it } from "bun:test";
import { BackgroundTaskManager, bgTasksPlugin } from "@cursedcode/bg-tasks";
import { hooksContinuationPlugin } from "@cursedcode/hooks-continuation";
import { hooksSessionPlugin } from "@cursedcode/hooks-session";
import { composePreset } from "@cursedcode/runtime-compose";
import { TmuxSessionManager, tmuxSubagentsPlugin } from "@cursedcode/tmux-subagents";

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

  it("handles background lifecycle launch cancel cleanup ordering", () => {
    const manager = new BackgroundTaskManager();

    manager.launch("task-1", 1000);
    manager.cancel("task-1", 1500);
    const removed = manager.cleanupStale(3000, 1000);

    expect(removed).toEqual(["task-1"]);
    expect(manager.eventLog()).toEqual([
      "launch:task-1",
      "cancel:task-1",
      "cleanup:task-1",
    ]);
  });

  it("handles tmux session lifecycle with attach detach and cleanup", () => {
    const manager = new TmuxSessionManager();

    manager.createSession("sess-1", 1000);
    manager.attach("sess-1", 1200);
    manager.detach("sess-1", 1400);
    manager.closeSession("sess-1", 1600);
    const removed = manager.cleanupClosed(4000, 1000);

    expect(removed).toEqual(["sess-1"]);
    expect(manager.eventLog()).toEqual([
      "create:sess-1",
      "attach:sess-1",
      "detach:sess-1",
      "close:sess-1",
      "cleanup:sess-1",
    ]);
  });
});
