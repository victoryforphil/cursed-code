import { describe, expect, it } from "bun:test";
import { tmuxSubagentsPlugin } from "../src/index";

describe("tmux-subagents", () => {
  it("publishes tmux integration config", () => {
    expect(tmuxSubagentsPlugin().config?.[0]?.value).toEqual({ tmuxIntegration: true });
  });
});
