import { describe, expect, it } from "bun:test";
import { bgTasksPlugin } from "../src/index";

describe("bg-tasks", () => {
  it("registers background tools", () => {
    const ids = bgTasksPlugin().tools?.map((tool) => tool.id) ?? [];
    expect(ids).toEqual(["cursed_background_output", "cursed_background_cancel"]);
  });
});
