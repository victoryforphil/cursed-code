import { describe, expect, it } from "bun:test";
import { compatUnprefixedAliasesPlugin } from "@cursedcode/compat-unprefixed-aliases";
import { composePreset } from "@cursedcode/runtime-compose";

describe("compat-aliases", () => {
  it("requires explicit alias opt-in", () => {
    expect(() => composePreset([compatUnprefixedAliasesPlugin()])).toThrow();

    const runtime = composePreset([compatUnprefixedAliasesPlugin()], {
      allowUnprefixedAliases: true,
    });
    expect(runtime.tools.some((tool) => tool.id === "grep")).toBeTrue();
  });
});
