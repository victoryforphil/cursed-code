import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function commandLoaderPlugin(): CursePlugin {
  return createPlugin({
    name: "command-loader",
    type: "command",
    config: [{ source: "command-loader", precedence: 35, value: { commandDiscovery: true } }],
    tools: [
      {
        id: "cursed_slashcommand",
        description: "Resolve and run slash commands.",
        execute: ({ command }) => ({ ok: true, command }),
      },
    ],
  });
}
