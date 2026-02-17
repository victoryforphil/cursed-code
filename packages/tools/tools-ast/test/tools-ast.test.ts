import { describe, expect, it } from "bun:test";
import { toolsAstPlugin } from "../src/index";

describe("tools-ast", () => {
  it("registers ast tools", () => {
    const ids = toolsAstPlugin().tools?.map((tool) => tool.id);
    expect(ids).toEqual(["cursed_ast_grep_search", "cursed_ast_grep_replace"]);
  });
});
