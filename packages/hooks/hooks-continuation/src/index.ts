import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function hooksContinuationPlugin(): CursePlugin {
  return createPlugin({
    name: "hooks-continuation",
    type: "hook",
    hooks: [
      {
        id: "hooks-continuation-guard",
        event: "chat.message",
        slot: "post",
        weight: 30,
      },
    ],
  });
}
