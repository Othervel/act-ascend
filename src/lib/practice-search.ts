export type PracticeSearch = { subject: string; topic: string; difficulty: string; count: number; mode: string };

const SUBJECT_IDS = ["math", "english", "reading", "science", "all"];
const DIFFICULTIES = ["mixed", "easy", "medium", "hard"];
const MODES = ["untimed", "timed", "smart", "review", "diagnostic", "full_test", "missed", "bookmarks"];

/** Practice links come from the address bar, so anything unknown falls back to the default. */
export function parsePracticeSearch(s: Record<string, unknown>): PracticeSearch {
  const pick = (v: unknown, allowed: string[]) => (typeof v === "string" && allowed.includes(v) ? v : allowed[0]!);
  const topic = s["topic"];
  const n = Number(s["count"]);
  return {
    subject: pick(s["subject"], SUBJECT_IDS),
    topic: typeof topic === "string" && topic.length > 0 && topic.length <= 80 ? topic : "all",
    difficulty: pick(s["difficulty"], DIFFICULTIES),
    count: Number.isFinite(n) && n > 0 ? Math.min(50, Math.round(n)) : 10,
    mode: pick(s["mode"], MODES),
  };
}
