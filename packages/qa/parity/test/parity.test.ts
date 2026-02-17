import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

describe("parity", () => {
  it("keeps parity matrix status values valid", () => {
    const matrixPath = join(import.meta.dir, "..", "..", "..", "..", "docs", "plans", "mvp_1", "09-parity-matrix.md");
    const matrix = readFileSync(matrixPath, "utf8");
    const rows = matrix
      .split("\n")
      .filter((line) => line.startsWith("|") && line.includes("|"))
      .slice(2);

    for (const row of rows) {
      const cols = row.split("|").map((part) => part.trim());
      const status = cols[5];
      expect(["not started", "in progress", "validated"].includes(status)).toBeTrue();
    }
  });
});
