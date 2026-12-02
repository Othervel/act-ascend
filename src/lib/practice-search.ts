export type PracticeSearch = { subject: string; topic: string; difficulty: string; count: number; mode: string };

export function parsePracticeSearch(s: Record<string, unknown>): PracticeSearch {
  const str = (v: unknown, d: string) => (typeof v === "string" && v.length > 0 ? v : d);
  const n = Number(s["count"]);
  return {
    subject: str(s["subject"], "math"),
    topic: str(s["topic"], "all"),
    difficulty: str(s["difficulty"], "mixed"),
    count: Number.isFinite(n) && n > 0 ? Math.min(50, Math.round(n)) : 10,
    mode: str(s["mode"], "untimed"),
  };
}
