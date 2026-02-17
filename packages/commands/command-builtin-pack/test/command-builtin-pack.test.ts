import { describe, expect, it } from "bun:test";
import { commandBuiltinPackPlugin } from "../src/index";

describe("command-builtin-pack", () => {
  it("publishes builtin command config", () => {
    expect(commandBuiltinPackPlugin().config?.[0]?.value).toEqual({ builtinCommands: ["help", "agents"] });
  });
});
