import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function toolsSessionPlugin(): CursePlugin {
  return createPlugin({
    name: "tools-session",
    type: "tool",
    tools: [
      { id: "cursed_session_list", description: "List sessions", execute: () => [] },
      { id: "cursed_session_read", description: "Read session", execute: () => ({}) },
      { id: "cursed_session_search", description: "Search session", execute: () => [] },
      { id: "cursed_session_info", description: "Get session info", execute: () => ({}) },
    ],
  });
}
