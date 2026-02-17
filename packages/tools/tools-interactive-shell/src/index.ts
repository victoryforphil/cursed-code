import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function toolsInteractiveShellPlugin(): CursePlugin {
  return createPlugin({
    name: "tools-interactive-shell",
    type: "tool",
    tools: [
      {
        id: "cursed_interactive_bash",
        description: "Run interactive shell workflows through tmux.",
        execute: ({ command }) => ({ launched: true, command }),
      },
    ],
  });
}
