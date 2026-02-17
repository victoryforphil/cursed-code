import { describe, expect, it } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

describe("release-checks", () => {
  it("has workspace and release docs", () => {
    const root = join(import.meta.dir, "..", "..", "..", "..");
    expect(existsSync(join(root, ".moon", "workspace.yml"))).toBeTrue();
    expect(existsSync(join(root, "docs", "migration-from-oh-my-opencode.md"))).toBeTrue();
  });

  it("keeps scoped package policy", () => {
    const root = join(import.meta.dir, "..", "..", "..", "..");
    const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
    expect(pkg.workspaces).toContain("packages/**");
  });
});
