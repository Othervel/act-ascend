import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { PracticeSearch } from "@/lib/practice-search";
import { dropUnfinished, unfinishedSets } from "@/lib/unfinished";

type Row = Record<string, unknown>;
const db = vi.hoisted(() => ({ questions: [] as Record<string, unknown>[], attempts: [] as Record<string, unknown>[], fail: false, reads: 0, hold: null as Promise<void> | null }));
const search = vi.hoisted(() => ({ current: {} as Record<string, unknown> }));
const user = vi.hoisted(() => ({ id: "u1", app_metadata: {} as Record<string, unknown> }));

// Just enough of the client for a practice set: reads with eq, in and range, and writes that hand back ids.
vi.mock("@/integrations/supabase/client", () => {
  const from = (table: string) => {
    let rows = [...(table === "questions" ? db.questions : table === "attempts" ? db.attempts : [])];
    let added: Record<string, unknown>[] | null = null;
    const run = async () => {
      if (added) {
        if (table === "attempts") await db.hold;
        return { data: added.map((r, k) => ({ id: r["id"] ?? `new-${k}` })), error: null };
      }
      if (table === "questions") db.reads++;
      return db.fail && table === "questions" ? { data: null, error: { message: "offline" } } : { data: rows, error: null };
    };
    const b: Record<string, unknown> = {};
    for (const k of ["select", "or", "not", "order", "limit", "update", "abortSignal"]) b[k] = () => b;
    b["eq"] = (c: string, v: unknown) => { rows = rows.filter((r) => !(c in r) || r[c] === v); return b; };
    b["in"] = (c: string, v: unknown[]) => { rows = rows.filter((r) => v.includes(r[c])); return b; };
    b["range"] = (a: number, z: number) => { rows = rows.slice(a, z + 1); return b; };
    b["insert"] = b["upsert"] = (r: Record<string, unknown> | Record<string, unknown>[]) => { added = [r].flat(); if (table === "attempts") db.attempts.push(...added); return b; };
    b["single"] = b["maybeSingle"] = async () => ({ data: added ? { id: "s1" } : (rows[0] ?? null), error: null });
    b["then"] = (ok: (v: unknown) => unknown, no: (e: unknown) => unknown) => run().then(ok, no);
    return b;
  };
  return { supabase: { from, auth: { getSession: async () => ({ data: { session: { user: { id: "u1" } } } }) }, rpc: async () => ({ data: null, error: { message: "off" } }) } };
});
vi.mock("@tanstack/react-router", async (real) => ({
  ...(await real<typeof import("@tanstack/react-router")>()),
  Link: ({ children }: { children: React.ReactNode }) => <a href="/">{children}</a>,
  createFileRoute: () => (options: object) => ({ ...options, options, useSearch: () => search.current, useRouteContext: () => ({ user }) }),
}));

const { Route } = await import("@/routes/_authenticated/practice/session");
const { loadSession } = await import("@/lib/session-load");
const Session = Route.options.component as React.ComponentType;

const question = (n: number, o: Row = {}): Row => ({
  id: `q${n}`, subject: "math", topic: "Algebra", difficulty: "easy", question_text: `Question text ${n}`, choices: ["one", "two", "three", "four"],
  correct_index: 1, explanation: "Because {B} is two.", figure: null, passage_id: null, position: n, passages: null, skill: null, ...o,
});
const set = (o: Partial<PracticeSearch> = {}): PracticeSearch => ({ subject: "math", topic: "all", difficulty: "mixed", count: 5, mode: "untimed", ...o });
const open = (s: PracticeSearch) => {
  search.current = s;
  return render(<QueryClientProvider client={new QueryClient()}><Session /></QueryClientProvider>);
};
const choice = (text: string) => screen.getByText(text).closest("button")!;
const pick = (text: string) => { choice(text).focus(); fireEvent.click(choice(text)); };

beforeEach(() => { Object.assign(db, { questions: [1, 2, 3].map((n) => question(n)), attempts: [], fail: false, reads: 0, hold: null }); });
afterEach(() => { cleanup(); user.app_metadata = {}; for (const u of unfinishedSets("u1")) dropUnfinished("u1", u.s); });

it("submits with Enter after a choice is picked with the mouse", async () => {
  open(set());
  await screen.findByText("one");
  pick("two");
  expect(db.attempts).toHaveLength(0);
  fireEvent.keyDown(choice("two"), { key: "Enter" });
  await screen.findByText("Correct.");
  await waitFor(() => expect(db.attempts).toMatchObject([{ selected_index: 1, correct: true }]));
});

it("leaves Enter alone on a choice that isn't picked", async () => {
  open(set());
  await screen.findByText("one");
  pick("two");
  fireEvent.keyDown(choice("three"), { key: "Enter" });
  expect(screen.queryByText("Correct.")).toBeNull();
});

it("doesn't bring back a removed set when an answer finishes saving late", async () => {
  let release = () => {};
  db.hold = new Promise<void>((r) => { release = r; });
  const page = open(set());
  await screen.findByText("one");
  pick("two");
  fireEvent.keyDown(choice("two"), { key: "Enter" });
  await waitFor(() => expect(db.attempts).toHaveLength(1));
  page.unmount();
  expect(unfinishedSets("u1")).toHaveLength(1);
  dropUnfinished("u1", set());
  await act(async () => { release(); await new Promise((r) => setTimeout(r, 0)); });
  expect(unfinishedSets("u1")).toEqual([]);
});

it("shows the loading error on the first failure", async () => {
  db.fail = true;
  open(set());
  expect(await screen.findByText("Couldn't load questions")).toBeInTheDocument();
  expect(db.reads).toBe(1);
});

it("lists every answer after a timed set, blanks included, with passage and explanation", async () => {
  const passages = { title: "The Harbor", body: "Fog sat on the harbor.", figure_url: "/figures/harbor.svg" };
  db.questions = [1, 2, 3].map((n) => question(n, { subject: "reading", topic: "Inferences", passage_id: "p1", passages, figure: n === 3 ? "/figures/three.svg" : null }));
  open(set({ subject: "reading", mode: "timed" }));
  await screen.findByText("one");
  pick("two");
  fireEvent.click(screen.getByRole("button", { name: /^Next/ }));
  pick("one");
  fireEvent.click(screen.getByRole("button", { name: /^Next/ }));
  fireEvent.click(screen.getByRole("button", { name: "Review section" }));
  fireEvent.click(screen.getByRole("button", { name: "Finish Reading" }));
  fireEvent.click(screen.getByRole("button", { name: "Finish section" }));

  // The blank one again with no clock, before any score shows.
  await screen.findByText("Before you see your score");
  expect(screen.queryByRole("region", { name: "Your answers" })).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Try it untimed" }));
  fireEvent.click(screen.getByRole("button", { name: /two/ }));
  fireEvent.click(screen.getByRole("button", { name: "See both scores" }));
  const two = within(await screen.findByRole("region", { name: "Your two scores" }));
  expect(two.getByText("1 of 3 right")).toBeInTheDocument();
  expect(two.getByText("2 of 3 right")).toBeInTheDocument();

  const list = within(await screen.findByRole("region", { name: "Your answers" }));
  expect(list.getByText("Right: B")).toBeInTheDocument();
  expect(list.getByText("You picked F, answer G")).toBeInTheDocument();
  expect(list.getByText("Left blank, answer B")).toBeInTheDocument();
  expect(list.queryByText("Because B is two.")).toBeNull(); // Details wait until a question is opened.

  fireEvent.click(list.getAllByRole("button", { name: "See the answer" })[2]!);
  expect(list.getByText("Because B is two.")).toBeInTheDocument();
  expect(list.getByAltText("Figure for this question")).toHaveAttribute("src", "/figures/three.svg");
  fireEvent.click(list.getByRole("button", { name: "Read the passage: The Harbor" }));
  expect(list.getByText(/Fog sat on the harbor/)).toBeInTheDocument();
  expect(list.getByAltText("Figures and tables for The Harbor")).toBeInTheDocument();
}, 20_000); // Many role lookups, slow in jsdom on a busy machine.

it("reviews as many mistakes as asked for, newest first", async () => {
  db.questions = Array.from({ length: 14 }, (_, k) => question(k));
  db.attempts = Array.from({ length: 14 }, (_, k) => ({ user_id: "u1", question_id: `q${k}`, correct: false, created_at: new Date(2026, 2, 1 + k).toISOString() })).reverse();
  const { questions } = await loadSession(set({ mode: "missed" }), "u1", new QueryClient());
  expect(questions.map((q) => q.id)).toEqual(["q13", "q12", "q11", "q10", "q9"]);
});

it("starts exactly as many passage questions as the button says", async () => {
  db.questions = Array.from({ length: 26 }, (_, k) => question(k, { subject: "english", passage_id: `p${k % 2}` }));
  for (const count of [5, 10, 20]) expect((await loadSession(set({ subject: "english", count }), "u1", new QueryClient())).questions).toHaveLength(count);
});

it("answers from the whiteboard, flips to the answer key, and comes back on the next question", async () => {
  user.app_metadata = { study_guide: true };
  open(set());
  await screen.findByText("one");
  expect(screen.queryByRole("group", { name: "Whiteboard" })).toBeNull();
  fireEvent.click(screen.getByRole("tab", { name: "Whiteboard" }));
  screen.getByRole("group", { name: "Whiteboard" });
  pick("two");
  fireEvent.click(screen.getByRole("button", { name: "Sure" }));
  await screen.findByText("Correct.");
  expect(screen.getByRole("tab", { name: "Answer key" })).toHaveAttribute("aria-selected", "true");
  expect(screen.queryByRole("group", { name: "Whiteboard" })).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Next" }));
  expect(await screen.findByRole("group", { name: "Whiteboard" })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Full screen" }));
  expect(within(screen.getByRole("dialog")).getByRole("list", { name: "Answer choices" })).toBeInTheDocument();
});

it("hides the whiteboard from students outside the test, and outside math", async () => {
  open(set());
  await screen.findByText("one");
  expect(screen.queryByRole("tab", { name: "Whiteboard" })).toBeNull();
  cleanup();
  user.app_metadata = { study_guide: true };
  db.questions = [question(1, { subject: "english" })];
  open(set({ subject: "english" }));
  await screen.findByText("one");
  expect(screen.queryByRole("tab", { name: "Whiteboard" })).toBeNull();
});
