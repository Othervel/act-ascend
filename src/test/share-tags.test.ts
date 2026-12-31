import { readdirSync, readFileSync } from "node:fs";
import { expect, it } from "vitest";

// A misspelled key still type-checks and renders, and the link preview is just gone.
it("spells the key of every og: tag as property", () => {
  const files = readdirSync("src/routes", { recursive: true }).map(String).filter((f) => f.endsWith(".tsx"));
  const keys = files.flatMap((f) => [...readFileSync(`src/routes/${f}`, "utf8").matchAll(/(\w+): "og:/g)].map((m) => `${f} ${m[1]}`));
  expect(keys.length).toBeGreaterThan(50);
  expect(keys.filter((k) => !k.endsWith(" property"))).toEqual([]);
});
