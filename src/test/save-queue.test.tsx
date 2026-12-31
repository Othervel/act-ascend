import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { UnsavedNotice } from "@/components/practice/UnsavedNotice";

type Row = Record<string, unknown> & { id: string };
type Fail = { code?: string; message: string } | null;
/** A stand-in database: rows by id, the signed-in student, and what goes wrong. */
const db = vi.hoisted(() => ({
  attempts: new Map<string, Record<string, unknown>>(), sessions: new Map<string, Record<string, unknown>>(), user: "ana" as string | null,
  /** Before a write lands. */ refuse: null as null | ((table: string, rows: Record<string, unknown>[]) => { code?: string; message: string } | null),
  /** After a write lands, as when the reply is lost. */ lose: false, writes: [] as string[],
}));
vi.mock("@/integrations/supabase/client", () => {
  const offline = { message: "TypeError: Failed to fetch" };
  const write = (table: "attempts" | "sessions", rows: Row[], apply: () => unknown) => {
    const run = async (): Promise<{ data: unknown; error: Fail }> => {
      await Promise.resolve();
      db.writes.push(table);
      const no = db.refuse?.(table, rows) ?? (rows.some((r) => "user_id" in r && r["user_id"] !== db.user) ? { code: "42501", message: "row-level security" } : null);
      if (no) return { data: null, error: no };
      const data = apply();
      return db.lose ? { data: null, error: offline } : { data, error: null };
    };
    return { abortSignal: run };
  };
  const from = (table: "sessions") => ({
    upsert: (list: Row | Row[], o: { ignoreDuplicates: boolean }) => {
      const rows = [list].flat();
      return write(table, rows, () => { for (const r of rows) if (!(o.ignoreDuplicates && db[table].has(r.id))) db[table].set(r.id, { ...db[table].get(r.id), ...r }); });
    },
  });
  // Like submit_answers: grades against the key (choice 1 for every question here), first answer stands unless it's a test answer being changed.
  const rpc = (name: string, args: Record<string, unknown>) => {
    if (name === "tag_mistake") {
      const id = args["p_attempt"] as string;
      return write("attempts", [{ id }], () => { if (db.attempts.has(id)) db.attempts.set(id, { ...db.attempts.get(id), mistake: args["p_mistake"] }); });
    }
    const rows = (args["answers"] as Record<string, unknown>[]).map((a) => ({
      id: a["id"] as string, question_id: a["question_id"], selected_index: a["selected"], correct: a["selected"] === 1, time_spent_sec: a["seconds"],
      confidence: a["confidence"], mode: a["mode"], session_id: a["session_id"], ...(a["at"] ? { created_at: a["at"] } : {}),
    }));
    return write("attempts", rows, () => rows.map((r) => {
      const old = db.attempts.get(r.id);
      if (!old || (args["p_overwrite"] && ["diagnostic", "full_test"].includes(old["mode"] as string))) db.attempts.set(r.id, { ...old, ...r, user_id: db.user });
      return { attempt_id: r.id, question_id: r.question_id, correct: db.attempts.get(r.id)!["correct"], correct_index: 1, explanation: "Because." };
    }));
  };
  return { supabase: { from, rpc, auth: { getSession: async () => ({ data: { session: db.user ? { user: { id: db.user } } : null } }) } } };
});

const { answerId, flush, graded, keepSaving, saveMistake, saveRows } = await import("@/lib/save-queue");
const SET = "3f0c1a52-9d1e-4b57-8a35-0f4f6a7b1c2d";
const Q = (n: number) => `a1b2c3d4-0000-4000-8000-00000000000${n}`;
const row = (n: number, o: object = {}) => ({ id: answerId(SET, Q(n)), overwrite: false, answer: { question_id: Q(n), selected_index: 1, time_spent_sec: 20, mode: "untimed", confidence: null, session_id: SET, ...o } });
const start = { id: SET, overwrite: false, session: { type: "practice", subject: "math" } };
const offline = () => { db.refuse = () => ({ message: "TypeError: Failed to fetch" }); };
const online = () => { db.refuse = null; db.lose = false; };
const pending = () => Object.keys(localStorage).filter((k) => k.includes("unsaved"));

beforeEach(() => { localStorage.clear(); db.attempts.clear(); db.sessions.clear(); db.writes = []; db.user = "ana"; online(); });
afterEach(() => { cleanup(); vi.useRealTimers(); });

it("makes the same id for the same question in a set, and a different one for any other", () => {
  expect(answerId(SET, Q(1))).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/);
  expect(answerId(SET, Q(1))).toBe(answerId(SET, Q(1)));
  expect(new Set([answerId(SET, Q(1)), answerId(SET, Q(2)), answerId(Q(3), Q(1))]).size).toBe(3);
});

it("keeps an answer that can't be saved, and saves all five once the connection is back", async () => {
  offline();
  expect(await saveRows("ana", [start, row(1)])).toBe(false);
  expect(db.attempts.size).toBe(0);
  online();
  for (const n of [2, 3, 4, 5]) expect(await saveRows("ana", [row(n)])).toBe(true);
  expect(db.attempts.size).toBe(5);
  expect(db.sessions.get(SET)).toMatchObject({ user_id: "ana", type: "practice" });
  expect(pending()).toEqual([]);
});

it("doesn't save an answer twice when the reply was lost", async () => {
  db.lose = true;
  expect(await saveRows("ana", [start, row(1)])).toBe(false);
  online();
  await flush("ana");
  expect(db.attempts.size).toBe(1);
  expect(pending()).toEqual([]);
});

it("keeps the first answer in practice and the last one in a test", async () => {
  await saveRows("ana", [row(1, { selected_index: 0 })]);
  await saveRows("ana", [row(1)]);
  expect(db.attempts.get(row(1).id)).toMatchObject({ selected_index: 0, correct: false });
  offline();
  await saveRows("ana", [{ ...row(2, { selected_index: 0, mode: "full_test" }), overwrite: true }]);
  await saveRows("ana", [{ ...row(2, { selected_index: 3, mode: "full_test" }), overwrite: true }]);
  await saveRows("ana", [row(2, { selected_index: null, mode: "full_test" })]); // A blank from another tab.
  online();
  await flush("ana");
  expect(db.attempts.get(row(2).id)).toMatchObject({ selected_index: 3 });
});

it("never sends one student's answers from another account", async () => {
  offline();
  await saveRows("ana", [start, row(1)]);
  online();
  db.user = "ben";
  db.writes = [];
  await flush("ana");
  await flush("ben");
  expect(db.writes).toEqual([]);
  db.user = "ana";
  await flush("ana");
  expect([...db.attempts.values()].map((r) => r["user_id"])).toEqual(["ana"]);
});

it("dates a late answer by when it was given", async () => {
  vi.useFakeTimers({ now: new Date("2026-03-10T20:00:00Z"), toFake: ["Date"] });
  offline();
  await saveRows("ana", [row(1)]);
  online();
  vi.setSystemTime(new Date("2026-03-11T14:00:00Z"));
  await flush("ana");
  expect(db.attempts.get(row(1).id)?.["created_at"]).toBe("2026-03-10T20:00:00.000Z");
  await saveRows("ana", [row(2)]);
  expect(db.attempts.get(row(2).id)).not.toHaveProperty("created_at");
});

it("saves a mistake tag with a waiting answer or on a saved one", async () => {
  offline();
  await saveRows("ana", [row(1, { selected_index: 0 })]);
  saveMistake("ana", row(1).id, "misread");
  online();
  await flush("ana");
  await flush("ana");
  expect(db.attempts.get(row(1).id)?.["mistake"]).toBe("misread");
  saveMistake("ana", row(1).id, null);
  await flush("ana");
  expect(db.attempts.get(row(1).id)?.["mistake"]).toBeNull();
});

it("isn't blocked by a removed question or a missing set, and keeps the rest", async () => {
  db.refuse = (table, rows) =>
    table === "sessions" ? { code: "23514", message: "check constraint" }
    : rows.some((r) => r["question_id"] === Q(1)) ? { code: "23503", message: 'violates foreign key constraint "attempts_question_id_fkey"' }
    : rows.some((r) => r["session_id"]) ? { code: "23503", message: 'violates foreign key constraint "attempts_session_id_fkey"' } : null;
  expect(await saveRows("ana", [start, row(1), row(2), row(3)])).toBe(true);
  expect([...db.attempts.values()].map((r) => [r["question_id"], r["session_id"]])).toEqual([[Q(2), null], [Q(3), null]]);
});

it("lets the database grade the answer and hands back the key", async () => {
  expect(await saveRows("ana", [row(1, { selected_index: 2 })])).toBe(true);
  expect(db.attempts.get(row(1).id)).toMatchObject({ correct: false });
  expect(graded(row(1).id)).toMatchObject({ correct: false, correct_index: 1, explanation: "Because." });
});

it("warns while answers wait, retries when the internet is back, and reloads the numbers", async () => {
  const saved = vi.fn();
  const stop = keepSaving("ana", saved);
  render(<UnsavedNotice userId="ana" />);
  offline();
  await act(async () => { await saveRows("ana", [row(1), row(2)]); });
  expect(screen.getByText("2 answers aren't saved yet")).toBeInTheDocument();
  expect(saved).not.toHaveBeenCalled();
  online();
  await act(async () => { window.dispatchEvent(new Event("online")); await flush("ana"); });
  expect(screen.queryByText(/saved yet/)).toBeNull();
  expect(saved).toHaveBeenCalledTimes(1);
  expect(db.attempts.size).toBe(2);
  stop();
});

it("sends what an earlier visit left behind", async () => {
  offline();
  await saveRows("ana", [row(1)]);
  online();
  const saved = vi.fn();
  const stop = keepSaving("ana", saved);
  await flush("ana");
  expect(db.attempts.size).toBe(1);
  expect(saved).toHaveBeenCalledTimes(1);
  stop();
});
