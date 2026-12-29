import { readdirSync, readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { figureSize } from "@/config/figure-sizes";

it("knows the real size of every picture, so pages hold its space while it loads", () => {
  const files = readdirSync("public/figures", { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".svg"));
  expect(files.length).toBeGreaterThan(50);
  for (const f of files) {
    const [, width, height] = /<svg[^>]*\swidth="([\d.]+)"\sheight="([\d.]+)"/.exec(readFileSync(`public/figures/${f}`, "utf8")) ?? [];
    expect(figureSize(`/figures/${f}`), f).toEqual({ width: Number(width), height: Number(height) });
  }
  expect(figureSize("https://example.com/x.png")).toEqual({});
});
