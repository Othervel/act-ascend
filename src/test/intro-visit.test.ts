import { describe, expect, it } from "vitest";
import { createIntroVisitTracker, INTRO_SEEN_KEY } from "@/lib/intro-visit";

function storage() {
  const values = new Map<string, string>();
  return { getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => { values.set(key, value); } };
}
const unavailable = (): Storage => { throw new Error("Storage denied"); };

describe("First-visit welcome", () => {
  it("shows once and stores a flag that survives a new visit", () => {
    const local = storage();
    const session = storage();
    const visit = createIntroVisitTracker();
    expect(visit(() => local, () => session)).toBe(true);
    expect(local.getItem(INTRO_SEEN_KEY)).toBe("true");
    expect(visit(() => local, () => session)).toBe(false);
    expect(createIntroVisitTracker()(() => local, () => session)).toBe(false);
  });
  it("falls back to once per session when local storage is unavailable", () => {
    const session = storage();
    expect(createIntroVisitTracker()(unavailable, () => session)).toBe(true);
    expect(createIntroVisitTracker()(unavailable, () => session)).toBe(false);
    expect(createIntroVisitTracker()(unavailable, () => storage())).toBe(true);
  });
  it("shows once in memory when all storage is unavailable", () => {
    const visit = createIntroVisitTracker();
    expect(visit(unavailable, unavailable)).toBe(true);
    expect(visit(unavailable, unavailable)).toBe(false);
  });
});