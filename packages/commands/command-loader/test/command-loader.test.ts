import { describe, expect, it } from "bun:test";
import { commandLoaderPlugin } from "../src/index";

describe("command-loader", () => {
  it("registers cursed_slashcommand", () => {
    expect(commandLoaderPlugin().tools?.[0]?.id).toBe("cursed_slashcommand");
  });
});
