import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function commandBuiltinPackPlugin(): CursePlugin {
  return createPlugin({
    name: "command-builtin-pack",
    type: "command",
    config: [{ source: "command-builtin-pack", precedence: 36, value: { builtinCommands: ["help", "agents"] } }],
  });
}
