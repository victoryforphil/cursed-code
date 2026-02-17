import { describe, expect, it } from "bun:test";
import { compatUnprefixedAliasesPlugin } from "../src/index";

describe("compat-unprefixed-aliases", () => {
  it("exports known alias allowlist", () => {
    expect(compatUnprefixedAliasesPlugin().tools?.map((tool) => tool.id)).toContain("grep");
  });
});
