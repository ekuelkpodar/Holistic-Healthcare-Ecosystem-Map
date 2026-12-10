import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { buildStatusBlock, readStatusBlock } from "../../scripts/status-block";

describe("documentation stays in step with the data", () => {
  it("IMPLEMENTATION_STATUS.md carries the current generated counts (run `npm run report` if this fails)", () => {
    expect(readStatusBlock()).toBe(buildStatusBlock());
  });
  it("the status document does not restate article word counts by hand", () => {
    const text = fs.readFileSync("docs/IMPLEMENTATION_STATUS.md", "utf8");
    const outside = text.replace(/<!-- generated:counts:start[\s\S]*?generated:counts:end -->/, "");
    expect(outside).not.toMatch(/\d+k\s*\+\s*\d+k words|\d{2,3}(,\d{3}|k) words/);
  });
  it("ships both licence files and the README names them", () => {
    expect(fs.readFileSync("LICENSE", "utf8")).toContain("MIT License");
    expect(fs.readFileSync("LICENSE-CONTENT", "utf8")).toContain("Attribution 4.0 International");
    const readme = fs.readFileSync("README.md", "utf8");
    expect(readme).toContain("LICENSE-CONTENT"); expect(readme).toContain("CC BY 4.0"); expect(readme).toContain("MIT");
  });
});
