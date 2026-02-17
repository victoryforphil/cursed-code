import { describe, expect, it } from "bun:test";
import { composePreset } from "@cursedcode/runtime-compose";
import { toolsAstPlugin } from "@cursedcode/tools-ast";
import { toolsSearchPlugin } from "@cursedcode/tools-search";
import { toolsSessionPlugin } from "@cursedcode/tools-session";

describe("tools-static", () => {
  it("composes static tool families", () => {
    const runtime = composePreset([
      toolsSearchPlugin(),
      toolsAstPlugin(),
      toolsSessionPlugin(),
    ]);
    expect(runtime.tools.length).toBe(8);
  });
});
