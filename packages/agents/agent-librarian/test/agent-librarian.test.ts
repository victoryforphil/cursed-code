import { describe, expect, it } from "bun:test";
import { agentLibrarianPlugin } from "../src/index";

describe("agent-librarian", () => {
  it("registers cursed-librarian", () => {
    expect(agentLibrarianPlugin().agents?.[0]?.id).toBe("cursed-librarian");
  });
});
