import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function hooksProductivityPlugin(): CursePlugin {
  return createPlugin({
    name: "hooks-productivity",
    type: "hook",
    hooks: [
      {
        id: "hooks-productivity-reminder",
        event: "chat.message",
        slot: "final",
        weight: 40,
      },
    ],
  });
}
