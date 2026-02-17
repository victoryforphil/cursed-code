import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function toolsAstPlugin(): CursePlugin {
  return createPlugin({
    name: "tools-ast",
    type: "tool",
    tools: [
      {
        id: "cursed_ast_grep_search",
        description: "Search AST nodes with ast-grep expressions.",
        execute: () => ({ ok: true }),
      },
      {
        id: "cursed_ast_grep_replace",
        description: "Replace AST matches with templates.",
        execute: () => ({ ok: true }),
      },
    ],
  });
}
