import { describe, expect, it } from "bun:test";
import { skillLoaderPlugin } from "../src/index";

describe("skill-loader-core", () => {
  it("defines deterministic skill source precedence", () => {
    const plugin = skillLoaderPlugin();
    expect(plugin.config?.[0]?.value).toEqual({ skillSources: ["project", "user", "builtin"] });
  });
});
