import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function bgTasksPlugin(): CursePlugin {
  return createPlugin({
    name: "bg-tasks",
    type: "feature",
    tools: [
      { id: "cursed_background_output", description: "Read background output.", execute: () => ({}) },
      { id: "cursed_background_cancel", description: "Cancel background task.", execute: () => ({}) },
    ],
  });
}
