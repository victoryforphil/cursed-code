import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function hooksGuardPlugin(): CursePlugin {
  return createPlugin({
    name: "hooks-guard",
    type: "hook",
    hooks: [
      {
        id: "hooks-guard-before",
        event: "tool.execute.before",
        slot: "default",
        weight: 20,
      },
      {
        id: "hooks-guard-after",
        event: "tool.execute.after",
        slot: "default",
        weight: 20,
      },
    ],
  });
}
