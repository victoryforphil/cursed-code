import { describe, expect, it } from "bun:test";
import { createPlugin } from "@cursedcode/core";
import { composeRuntime } from "../src/index";

describe("runtime-compose", () => {
  it("composes plugins into deterministic runtime object", () => {
    const runtime = composeRuntime({
      plugins: [
        createPlugin({
          name: "toolpack",
          type: "tool",
          tools: [
            {
              id: "cursed_grep",
              description: "search",
              execute: () => "ok",
            },
          ],
        }),
      ],
    });

    expect(runtime.tools).toHaveLength(1);
    expect(runtime.tools[0]?.id).toBe("cursed_grep");
  });

  it("allows aliases only when explicitly enabled", () => {
    expect(() =>
      composeRuntime({
        plugins: [
          createPlugin({
            name: "compat",
            type: "compat",
            tools: [
              {
                id: "grep",
                description: "legacy alias",
                execute: () => true,
              },
            ],
          }),
        ],
      }),
    ).toThrow("Tool ID must use cursed_ prefix");

    const runtime = composeRuntime({
      plugins: [
        createPlugin({
          name: "compat",
          type: "compat",
          tools: [
            {
              id: "grep",
              description: "legacy alias",
              execute: () => true,
            },
          ],
        }),
      ],
      options: { allowUnprefixedAliases: true },
    });

    expect(runtime.tools[0]?.id).toBe("grep");
  });
});
