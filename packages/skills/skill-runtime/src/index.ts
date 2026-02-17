import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function skillRuntimePlugin(): CursePlugin {
  return createPlugin({
    name: "skill-runtime",
    type: "skill",
    tools: [
      {
        id: "cursed_skill",
        description: "Run a loaded skill by identifier.",
        execute: ({ id }) => ({ ok: true, id }),
      },
    ],
  });
}
