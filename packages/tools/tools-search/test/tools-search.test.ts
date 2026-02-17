import { describe, expect, it } from "bun:test";
import { toolsSearchPlugin } from "../src/index";

describe("tools-search", () => {
  it("registers cursed_grep and cursed_glob", () => {
    const ids = toolsSearchPlugin().tools?.map((tool) => tool.id) ?? [];
    expect(ids).toEqual(["cursed_grep", "cursed_glob"]);
  });
});
