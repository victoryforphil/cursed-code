import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function hooksTransformPlugin(): CursePlugin {
  return createPlugin({
    name: "hooks-transform",
    type: "hook",
    hooks: [
      {
        id: "hooks-transform-context-inject",
        event: "messages.transform",
        slot: "default",
        weight: 10,
      },
      {
        id: "hooks-transform-validator",
        event: "messages.transform",
        slot: "post",
        weight: 20,
      },
    ],
  });
}
