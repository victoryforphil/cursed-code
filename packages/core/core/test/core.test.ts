import { describe, expect, it } from "bun:test";
import {
  composePlugins,
  createPlugin,
  resolveModelCategory,
  sortHooks,
  type HookManifest,
} from "../src/index";

describe("core composition", () => {
  it("merges config fragments deterministically", () => {
    const runtime = composePlugins([
      createPlugin({
        name: "a",
        type: "feature",
        config: [
          { source: "z", precedence: 20, value: { mode: "slow", one: true } },
        ],
      }),
      createPlugin({
        name: "b",
        type: "feature",
        config: [
          { source: "a", precedence: 20, value: { mode: "fast" } },
          { source: "b", precedence: 30, value: { done: true } },
        ],
      }),
    ]);

    expect(runtime.config).toEqual({ mode: "slow", one: true, done: true });
  });

  it("enforces tool and agent prefix policy", () => {
    expect(() =>
      composePlugins([
        createPlugin({
          name: "bad-tool",
          type: "tool",
          tools: [{ id: "grep", description: "x", execute: () => true }],
        }),
      ]),
    ).toThrow("Tool ID must use cursed_ prefix");

    expect(() =>
      composePlugins([
        createPlugin({
          name: "bad-agent",
          type: "agent",
          agents: [{ id: "atlas", name: "atlas", description: "atlas" }],
        }),
      ]),
    ).toThrow("Agent ID must use cursed- prefix");
  });

  it("detects duplicate tool IDs", () => {
    expect(() =>
      composePlugins([
        createPlugin({
          name: "a",
          type: "tool",
          tools: [{ id: "cursed_grep", description: "x", execute: () => true }],
        }),
        createPlugin({
          name: "b",
          type: "tool",
          tools: [{ id: "cursed_grep", description: "y", execute: () => true }],
        }),
      ]),
    ).toThrow("Duplicate tool ID");
  });

  it("detects hook slot collisions when non-mergeable", () => {
    expect(() =>
      composePlugins([
        createPlugin({
          name: "a",
          type: "hook",
          hooks: [
            {
              id: "a",
              event: "chat.message",
              slot: "default",
              weight: 10,
              mergeable: false,
            },
          ],
        }),
        createPlugin({
          name: "b",
          type: "hook",
          hooks: [
            {
              id: "b",
              event: "chat.message",
              slot: "default",
              weight: 10,
              mergeable: false,
            },
          ],
        }),
      ]),
    ).toThrow("Hook slot collision");
  });
});

describe("hook sorting", () => {
  it("sorts by event slot and weight", () => {
    const hooks: HookManifest[] = [
      { id: "three", event: "chat.message", slot: "post", weight: 5 },
      { id: "one", event: "chat.message", slot: "pre", weight: 1 },
      { id: "two", event: "chat.message", slot: "default", weight: 1 },
    ];

    expect(sortHooks(hooks).map((hook) => hook.id)).toEqual(["one", "two", "three"]);
  });
});

describe("model/category resolution", () => {
  it("uses deterministic precedence across request, agent override, category, and provider defaults", () => {
    const config = {
      defaultProvider: "anthropic",
      providers: {
        anthropic: {
          defaultModel: "claude-sonnet",
          categories: {
            planning: "claude-opus",
          },
        },
      },
      categories: {
        planning: {
          model: "category-model",
          provider: "anthropic",
        },
      },
      agents: {
        "cursed-sisyphus": {
          model: "agent-override-model",
          category: "planning",
        },
      },
    };

    const baseAgent = {
      id: "cursed-sisyphus",
      name: "Sisyphus",
      description: "Main",
      model: "agent-model",
      category: "coding",
    };

    expect(resolveModelCategory({ agent: baseAgent, config })).toEqual({
      provider: "anthropic",
      category: "planning",
      model: "agent-override-model",
    });

    expect(
      resolveModelCategory({
        agent: baseAgent,
        config,
        request: { category: "planning" },
      }),
    ).toEqual({
      provider: "anthropic",
      category: "planning",
      model: "agent-override-model",
    });

    expect(
      resolveModelCategory({
        agent: baseAgent,
        config,
        request: { category: "planning", model: "request-model" },
      }),
    ).toEqual({
      provider: "anthropic",
      category: "planning",
      model: "request-model",
    });

    expect(
      resolveModelCategory({
        agent: {
          id: "cursed-atlas",
          name: "Atlas",
          description: "Lifecycle",
        },
        config,
      }),
    ).toEqual({
      provider: "anthropic",
      category: undefined,
      model: "claude-sonnet",
    });
  });
});
