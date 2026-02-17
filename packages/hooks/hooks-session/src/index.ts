import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function hooksSessionPlugin(): CursePlugin {
  return createPlugin({
    name: "hooks-session",
    type: "hook",
    hooks: [
      {
        id: "hooks-session-start",
        event: "chat.message",
        slot: "pre",
        weight: 10,
      },
    ],
  });
}
