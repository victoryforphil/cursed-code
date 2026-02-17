import { describe, expect, it } from "bun:test";
import { hooksProductivityPlugin } from "../src/index";

describe("hooks-productivity", () => {
  it("registers productivity reminder hook", () => {
    expect(hooksProductivityPlugin().hooks?.[0]?.id).toBe("hooks-productivity-reminder");
  });
});
