import { useSyncExternalStore } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import type { Database, TablesInsert } from "@/integrations/supabase/types";

/**
 * Answers go onto this device first and leave it only once the database has them, so a dropped connection or a
 * closed page loses nothing. Every row's id is made here, so sending one again can't save it twice. Each student's
 * rows sit under their own user id and are sent only while that student is signed in.
 */

// No `correct`: the database grades every answer (submit_answers) against a key the browser doesn't have.
type AnswerRow = Required<Pick<TablesInsert<"attempts">, "question_id" | "selected_index" | "time_spent_sec" | "mode" | "confidence" | "session_id">>;
type Graded = Database["public"]["Functions"]["submit_answers"]["Returns"][number];
type SessionRow = Pick<TablesInsert<"sessions">, "type" | "subject" | "finished_at" | "score_json">;
/** `overwrite`: replace a row saved earlier under this id. Without it the first save stands. */
type Item = { id: string; overwrite: boolean; answer?: AnswerRow; session?: SessionRow; mistake?: string | null };
type Stored = { key: string; raw: string; item: Item & { at: number } };

const PREFIX = "act-ascend:unsaved:v1:";
const keyOf = (userId: string, id: string) => `${PREFIX}${userId}:${id}`;
const RETRY_MS = 20_000;
const TIMEOUT_MS = 20_000;
/** An answer that waited longer than this is dated by when it was given, not by when it got through. */
const LATE_MS = 60_000;

// One storage key per row, so two tabs never overwrite each other's list. The map stands in when storage is full or blocked.
const memory = new Map<string, string>();
function read(key: string) {
  try { return localStorage.getItem(key) ?? memory.get(key) ?? null; } catch { return memory.get(key) ?? null; }
}
function write(key: string, item: Stored["item"]) {
  const raw = JSON.stringify(item);
  try { localStorage.setItem(key, raw); memory.delete(key); } catch { memory.set(key, raw); }
}
function stored(userId: string): Stored[] {
  let keys: string[] = [];
  try { keys = Object.keys(localStorage); } catch { /* Storage is blocked; the map has them. */ }
  return [...new Set([...keys, ...memory.keys()])].filter((k) => k.startsWith(`${PREFIX}${userId}:`)).flatMap((key) => {
    const raw = read(key);
    try { return raw ? [{ key, raw, item: JSON.parse(raw) as Stored["item"] }] : []; } catch { return []; }
  }).sort((a, b) => a.item.at - b.item.at);
}
/** Forgets a row that is saved, unless it changed while it was being sent. */
function done({ key, raw }: Stored) {
  if (read(key) !== raw) return;
  memory.delete(key);
  try { localStorage.removeItem(key); } catch { /* It was only in the map. */ }
}

/** One id per question in a set, the same after a refresh and in every tab, made by combining the two ids. */
export function answerId(setId: string, questionId: string) {
  const [a, b] = [setId, questionId].map((id) => id.replaceAll("-", ""));
  const hex = Array.from(a!, (c, k) => (parseInt(c, 16) ^ parseInt(b![k]!, 16)).toString(16)).join("");
  return hex.replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, "$1-$2-$3-$4-$5");
}

type DbError = { code?: string; message: string };
/** The database said no to the row itself (bad value, missing question), so trying again won't help. */
const refused = (e: DbError) => /^2[23]/.test(e.code ?? "");

const timeout = () => AbortSignal.timeout(TIMEOUT_MS);

const results = new Map<string, Graded>();
/** How the database graded a saved answer, with its key (no key for test answers). Undefined until it's saved from this page. */
export const graded = (id: string) => results.get(id);

async function insertAnswers(list: Stored[], overwrite: boolean): Promise<DbError | null> {
  const late = Date.now() - Math.min(...list.map((x) => x.item.at)) > LATE_MS;
  const answers = list.map(({ item: { id, at, answer: a } }) => ({ id, question_id: a!.question_id, selected: a!.selected_index, seconds: a!.time_spent_sec, confidence: a!.confidence, mode: a!.mode, session_id: a!.session_id, ...(late ? { at: new Date(at).toISOString() } : {}) }));
  const { data, error } = await supabase.rpc("submit_answers", { answers, p_overwrite: overwrite }).abortSignal(timeout());
  for (const row of data ?? []) results.set(row.attempt_id, row);
  return error;
}

/** Saves answers together, then one by one if a row is refused. False when they have to wait. */
async function sendAnswers(userId: string, list: Stored[], overwrite: boolean): Promise<boolean> {
  if (list.length === 0) return true;
  const error = await insertAnswers(list, overwrite);
  if (!error) return true;
  if (!refused(error)) return false;
  if (list.length > 1) {
    for (const x of list) if (!(await sendAnswers(userId, [x], overwrite))) return false;
    return true;
  }
  const [only] = list;
  if (only?.item.answer?.session_id && /session_id/.test(error.message)) {
    return sendAnswers(userId, [{ ...only, item: { ...only.item, answer: { ...only.item.answer, session_id: null } } }], overwrite);
  }
  return true; // The question was removed from the bank, and its answers with it.
}

/** Sends everything waiting. False when something has to wait. */
async function send(userId: string, list: Stored[]): Promise<boolean> {
  // A set's own row goes first, because its answers point at it.
  for (const x of list) {
    if (!x.item.session) continue;
    const { error } = await supabase.from("sessions").upsert({ ...x.item.session, id: x.item.id, user_id: userId }, { ignoreDuplicates: !x.item.overwrite }).abortSignal(timeout());
    if (error && !refused(error)) return false;
    done(x);
  }
  for (const overwrite of [false, true]) {
    const answers = list.filter((x) => x.item.answer && x.item.overwrite === overwrite);
    if (!(await sendAnswers(userId, answers, overwrite))) return false;
    for (const x of answers) if (x.item.mistake === undefined) done(x);
  }
  for (const x of list) {
    if (x.item.mistake === undefined) continue;
    const { error } = await supabase.rpc("tag_mistake", { p_attempt: x.item.id, p_mistake: x.item.mistake }).abortSignal(timeout());
    // 42501: the answer isn't there (deleted with the question), so trying again won't help.
    if (error && !refused(error) && error.code !== "42501") return false;
    if (error) toast.error("Couldn't save that tag.");
    done(x);
  }
  return true;
}

/** The student whose rows couldn't be sent on the last try. */
let stuck: string | null = null;
let onSaved = () => {};
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());
const waiting = (userId: string) => stored(userId).filter((x) => x.item.answer).length;

function settle(userId: string, ok: boolean) {
  if (!ok && stuck !== userId && waiting(userId) > 0) toast.warning("Your answers aren't saving right now. They're kept on this device and will save when you're back online.", { id: "unsaved" });
  if (ok && stuck === userId) toast.success("Your waiting answers are saved.", { id: "unsaved" });
  stuck = ok ? null : userId;
  notify();
}

async function run(userId: string) {
  let sent = false, ok = true;
  try {
    for (let list = stored(userId); ok && list.length > 0; list = stored(userId)) {
      const { data } = await supabase.auth.getSession();
      ok = data.session?.user.id === userId && (await send(userId, list));
      sent ||= ok;
    }
  } catch { ok = false; }
  running.delete(userId); // In the same step as the last look at the list, so nothing added later is missed.
  settle(userId, ok);
  if (sent) onSaved();
}

const running = new Map<string, Promise<void>>();
/** Sends what's waiting for this student. Safe to call at any time. */
export function flush(userId: string) {
  const now = running.get(userId);
  if (now) return now;
  const next = run(userId);
  // run() may already be over when there was nothing to send.
  if (stored(userId).length > 0) running.set(userId, next);
  return next;
}

/** Keeps rows on this device and sends them. True once they are saved, false while they have to wait. */
export async function saveRows(userId: string, items: Item[]) {
  for (const item of items) {
    const key = keyOf(userId, item.id);
    const raw = read(key);
    if (raw && !item.overwrite) continue; // The first answer stands.
    const old = raw ? (JSON.parse(raw) as Stored["item"]) : null;
    write(key, { ...old, ...item, at: old?.at ?? Date.now() });
  }
  await flush(userId);
  return items.every((x) => read(keyOf(userId, x.id)) === null);
}

/** Tags why an answer was missed, on the row still waiting here or the one already saved. */
export function saveMistake(userId: string, id: string, mistake: string | null) {
  const key = keyOf(userId, id);
  const raw = read(key);
  write(key, { ...(raw ? (JSON.parse(raw) as Stored["item"]) : { id, overwrite: false, at: Date.now() }), mistake });
  void flush(userId);
}

/** Sends anything left from an earlier visit, then keeps trying while the student is signed in. */
export function keepSaving(userId: string, saved: () => void) {
  onSaved = saved;
  const go = () => { if (stored(userId).length > 0) void flush(userId); else if (stuck === userId) settle(userId, true); }; // Nothing left but still marked: another tab saved them.
  go();
  const timer = window.setInterval(go, RETRY_MS);
  window.addEventListener("online", go);
  document.addEventListener("visibilitychange", go);
  return () => {
    onSaved = () => {};
    window.clearInterval(timer);
    window.removeEventListener("online", go);
    document.removeEventListener("visibilitychange", go);
  };
}

const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };
/** How many answers couldn't be saved yet. Zero while a save is simply on its way. */
export const useUnsaved = (userId: string) => useSyncExternalStore(subscribe, () => (stuck === userId ? waiting(userId) : 0), () => 0);
