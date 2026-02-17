import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function toolsSearchPlugin(): CursePlugin {
  return createPlugin({
    name: "tools-search",
    type: "tool",
    tools: [
      { id: "cursed_grep", description: "Search content with regex.", execute: () => ({ ok: true }) },
      { id: "cursed_glob", description: "Search file paths by glob.", execute: () => ({ ok: true }) },
    ],
  });
}
