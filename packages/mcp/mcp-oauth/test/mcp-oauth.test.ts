import { describe, expect, it } from "bun:test";
import { mcpOauthPlugin } from "../src/index";

describe("mcp-oauth", () => {
  it("exposes oauth-enabled config fragment", () => {
    expect(mcpOauthPlugin().config?.[0]?.value).toEqual({ mcpOauth: { enabled: true } });
  });
});
