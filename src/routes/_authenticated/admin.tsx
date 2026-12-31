import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { ArrowDownRight, ArrowUpRight, BarChart3, PackageCheck, Radio, ChevronLeft, ChevronRight, FileUp, Inbox, ListChecks, Mail, MessageSquare, Pencil, Plus, Search, Shield, Star, Trash2, Users, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { EmptyState, PageTitle, Panel, PillTabs, StatCard } from "@/components/act/ui";
import { MathText } from "@/components/act/MathText";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { KIND_LABEL } from "@/lib/talk";
import { periodTrend } from "@/lib/trend";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { APP_NAME, SUBJECTS, TOPICS, subjectLabel, type Subject } from "@/config/app";
import { LEDGES } from "@/content/climb";
import { QUESTION_COLUMNS, allRows, answerKeys, isAdminQuery, questionCountsQuery } from "@/lib/queries";
import { IMPORT_COLUMNS, QuestionDraft, firstIssue, parseImport } from "@/lib/question-import";
import { cn } from "@/lib/utils";
import { listPacks, loadPack } from "@/lib/packs";

const DESCRIPTION = "Manage questions, import in bulk, read feedback and see site stats.";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({ meta: [{ title: `Admin — ${APP_NAME}` }, { name: "description", content: DESCRIPTION }, { property: "og:title", content: `Admin — ${APP_NAME}` }, { property: "og:description", content: DESCRIPTION }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Admin,
});

type Tab = "reports" | "stats" | "students" | "questions" | "import" | "packs" | "talk" | "feedback";
type Question = Tables<"questions">;
const LETTERS = "ABCDE";

function Admin() {
  const { user } = Route.useRouteContext();
  const admin = useQuery(isAdminQuery(user.id));
  const [tab, setTab] = useState<Tab>("stats");
  const waiting = useQuery({ ...talkQueueQuery, enabled: admin.data === true });
  if (admin.isPending) return <Skeleton className="h-40 rounded-3xl" />;
  if (!admin.data) return <div><PageTitle title="Admin" icon={Shield} /><EmptyState icon={Shield} title="Admins only" body="This page is for site admins." /></div>;
  return (
    <div>
      <PageTitle title="Admin" icon={Shield} />
      <PillTabs label="Admin tools" value={tab} onChange={setTab} options={[{ value: "stats", label: "Stats" }, { value: "students", label: "Students" }, { value: "questions", label: "Questions" }, { value: "import", label: "Bulk import" }, { value: "packs", label: "Question packs" }, { value: "talk", label: waiting.data?.length ? `Talk ${waiting.data.length}` : "Talk" }, { value: "reports", label: "Reports" }, { value: "feedback", label: "Feedback" }]} />
      <div className="mt-4 grid grid-cols-1 gap-4">
        {tab === "stats" && <Stats />}
        {tab === "students" && <Students />}
        {tab === "questions" && <Questions />}
        {tab === "import" && <BulkImport onDone={() => setTab("questions")} />}
        {tab === "packs" && <Packs />}
        {tab === "talk" && <TalkQueue />}
        {tab === "reports" && <Reports />}
        {tab === "feedback" && <Feedback />}
      </div>
    </div>
  );
}

/* ---------- Stats ---------- */

type SiteStats = { students: number; new_students_week: number; answers_total: number; answers_week: number; active_week: number; open_reports: number; online_now?: number };

function Stats() {
  const site = useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("admin_stats");
      if (error) throw error;
      return data as SiteStats;
    },
    retry: false,
    refetchInterval: 60_000,
  });
  const counts = useQuery(questionCountsQuery());
  const bySubject = SUBJECTS.map((s) => ({ ...s, n: counts.data?.filter((q) => q.subject === s.id).length ?? 0 }));
  return (
    <>
      {site.isError ? (
        <Panel><p className="font-semibold">Student stats aren't set up yet</p><p className="mt-1 text-sm text-muted-foreground">Run <code>drizzle/migrations/0002_admin_stats.sql</code> in the Supabase SQL editor, then refresh.</p></Panel>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Students" value={site.data?.students ?? "…"} badge={site.data ? `+${site.data.new_students_week} this week` : undefined} icon={Users} highlight />
          <StatCard label="Online now" value={site.data ? (site.data.online_now ?? "—") : "…"} icon={Radio}>
            <p className="text-sm text-muted-foreground">{site.data?.online_now === undefined && site.data ? "Run 0004_visits.sql to turn this on" : "Signed in, active in the last 5 minutes"}</p>
          </StatCard>
          <StatCard label="Active this week" value={site.data?.active_week ?? "…"} icon={BarChart3} />
          <StatCard label="Answers this week" value={site.data?.answers_week ?? "…"} badge={site.data ? `${site.data.answers_total} total` : undefined} icon={ListChecks} />
        </div>
      )}
      <TrapStats />
      <GameStats />
      {!site.isError && <DailyActive />}
      {!site.isError && <DailyTrends />}
      <Panel>
        <h2 className="text-lg font-semibold">Questions by subject</h2>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {bySubject.map((s) => (
            <li key={s.id} className="rounded-2xl bg-secondary p-4"><p className="text-sm text-muted-foreground">{s.label}</p><p className="text-3xl font-bold tabular-nums">{counts.isPending ? "…" : s.n}</p></li>
          ))}
        </ul>
        {site.data && site.data.open_reports > 0 && <p className="mt-4 text-sm text-muted-foreground">{site.data.open_reports} open question report{site.data.open_reports === 1 ? "" : "s"} from students.</p>}
      </Panel>
    </>
  );
}

const DAILY_CHART = { students: { label: "Students", color: "var(--primary)" } } satisfies ChartConfig;
const dayLabel = (day: string, opts: Intl.DateTimeFormatOptions) => new Date(`${day}T00:00:00`).toLocaleDateString(undefined, opts);

/** Students who answered at least one question each day, last 30 days, in the admin's time zone. */
function DailyActive() {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const daily = useQuery({
    queryKey: ["admin-daily-active", tz],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("admin_daily_active", { days: 30, tz });
      if (error) throw error;
      return data.map((r) => ({ day: r.day, students: Number(r.students) }));
    },
    retry: false,
  });
  const rows = daily.data ?? [];
  const today = rows.at(-1)?.students ?? 0;
  const peak = rows.reduce((best, r) => (r.students > best.students ? r : best), { day: "", students: 0 });
  return (
    <Panel>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Students online per day</h2>
          <p className="mt-1 text-sm text-muted-foreground">Students who opened the site or answered a question, last 30 days</p>
        </div>
        {daily.data && (
          <div className="flex gap-2 text-sm">
            <span className="rounded-full bg-lime px-3 py-1 font-semibold text-accent-foreground">{today} today</span>
            {peak.students > 0 && <span className="rounded-full bg-secondary px-3 py-1">Best: {peak.students} on {dayLabel(peak.day, { month: "short", day: "numeric" })}</span>}
          </div>
        )}
      </div>
      {daily.isPending ? (
        <Skeleton className="mt-4 h-56 rounded-2xl" />
      ) : daily.isError ? (
        <p className="mt-4 text-sm text-muted-foreground">Run <code>drizzle/migrations/0003_admin_daily_active.sql</code> in the Supabase SQL editor, then refresh.</p>
      ) : (
        <ChartContainer config={DAILY_CHART} className="mt-4 aspect-auto h-56 w-full">
          <BarChart data={rows} margin={{ top: 8, right: 4, left: -16, bottom: 0 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="day" tickLine={false} axisLine={false} minTickGap={20} tickFormatter={(d: string) => dayLabel(d, { month: "short", day: "numeric" })} />
            <YAxis allowDecimals={false} tickLine={false} axisLine={false} width={40} />
            <ChartTooltip cursor={false} content={<ChartTooltipContent labelFormatter={(d) => dayLabel(String(d), { weekday: "short", month: "short", day: "numeric" })} />} />
            <Bar dataKey="students" fill="var(--color-students)" radius={6} />
          </BarChart>
        </ChartContainer>
      )}
    </Panel>
  );
}

type Series = { day: string; answers: number; visitors: number };
const TREND_CHARTS = [
  { key: "answers", title: "Questions solved per day", subtitle: "Answers from all students, last 30 days", config: { answers: { label: "Questions", color: "var(--primary)" } } },
  { key: "visitors", title: "Students signed in per day", subtitle: "Signed-in students who opened the site, last 30 days", config: { visitors: { label: "Students", color: "var(--primary)" } } },
] as const satisfies readonly { key: keyof Omit<Series, "day">; title: string; subtitle: string; config: ChartConfig }[];

/** Questions solved and students signed in per day, each with its change vs the week before. */
function DailyTrends() {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const series = useQuery({
    queryKey: ["admin-daily-series", tz],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("admin_daily_series", { days: 30, tz });
      if (error) throw error;
      return data.map((r): Series => ({ day: r.day, answers: Number(r.answers), visitors: Number(r.visitors) }));
    },
    retry: false,
  });
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {TREND_CHARTS.map((c) => {
        const rows = series.data ?? [];
        const trend = periodTrend(rows.map((r) => r[c.key]));
        return (
          <Panel key={c.key}>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="text-lg font-semibold">{c.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{c.subtitle}</p>
              </div>
              {series.data && (
                <div className="shrink-0 text-right">
                  <p className="text-3xl font-bold tabular-nums">{rows.at(-1)?.[c.key] ?? 0}<span className="ml-1 text-sm font-normal text-muted-foreground">today</span></p>
                  <TrendPill pct={trend.pct} />
                </div>
              )}
            </div>
            {series.isPending ? (
              <Skeleton className="mt-4 h-56 rounded-2xl" />
            ) : series.isError ? (
              <p className="mt-4 text-sm text-muted-foreground">Run <code>drizzle/migrations/0007_admin_daily_series.sql</code> in the Supabase SQL editor, then refresh.</p>
            ) : (
              <ChartContainer config={c.config} className="mt-4 aspect-auto h-56 w-full">
                <AreaChart data={rows} margin={{ top: 8, right: 4, left: -4, bottom: 0 }}>
                  <defs>
                    <linearGradient id={`fill-${c.key}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={`var(--color-${c.key})`} stopOpacity={0.28} />
                      <stop offset="100%" stopColor={`var(--color-${c.key})`} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" />
                  <XAxis dataKey="day" tickLine={false} axisLine={false} minTickGap={24} tickFormatter={(d: string) => dayLabel(d, { month: "short", day: "numeric" })} />
                  <YAxis allowDecimals={false} tickLine={false} axisLine={false} width={44} />
                  <ChartTooltip cursor={{ strokeDasharray: "3 3" }} content={<ChartTooltipContent labelFormatter={(d) => dayLabel(String(d), { weekday: "short", month: "short", day: "numeric" })} />} />
                  <Area dataKey={c.key} type="monotone" stroke={`var(--color-${c.key})`} strokeWidth={2.5} fill={`url(#fill-${c.key})`} activeDot={{ r: 5, strokeWidth: 0 }} />
                </AreaChart>
              </ChartContainer>
            )}
          </Panel>
        );
      })}
    </div>
  );
}

/** Green up / red down change vs the previous 7 days. */
function TrendPill({ pct }: { pct: number | null }) {
  if (pct === null) return <p className="mt-1 text-xs text-muted-foreground">No data the week before</p>;
  const up = pct >= 0;
  const Icon = up ? ArrowUpRight : ArrowDownRight;
  return (
    <p className="mt-1 flex items-center justify-end gap-1.5 text-xs text-muted-foreground">
      <span className={cn("inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-sm font-semibold tabular-nums", up ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive")}>
        <Icon className="h-4 w-4" aria-hidden />{up ? "+" : ""}{pct}%
      </span>
      <span>vs last week</span>
    </p>
  );
}

/* ---------- Questions ---------- */

const PAGE = 20;

function Questions() {
  const [subject, setSubject] = useState<"all" | Subject>("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [editing, setEditing] = useState<Question | "new" | null>(null);
  const list = useQuery({
    queryKey: ["admin-questions", subject, search, page],
    queryFn: async () => {
      let q = supabase.from("questions").select(QUESTION_COLUMNS, { count: "exact" }).order("created_at", { ascending: false }).range(page * PAGE, page * PAGE + PAGE - 1);
      if (subject !== "all") q = q.eq("subject", subject);
      if (search.trim()) q = q.ilike("question_text", `%${search.trim()}%`);
      const { data, error, count } = await q;
      if (error) throw error;
      // Answer keys aren't readable as columns; admins get them from question_keys.
      const keys = await answerKeys((data ?? []).map((r) => r.id));
      return { rows: (data ?? []).map((r): Question => ({ ...r, correct_index: 0, explanation: null, ...keys.get(r.id) })), count: count ?? 0 };
    },
    placeholderData: (prev) => prev,
  });
  const pages = Math.max(1, Math.ceil((list.data?.count ?? 0) / PAGE));
  const reset = <T,>(set: (v: T) => void) => (v: T) => { set(v); setPage(0); };

  return (
    <>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input aria-label="Search question text" placeholder="Search question text" className="h-11 rounded-full pl-10" value={search} onChange={(e) => reset(setSearch)(e.target.value)} />
        </div>
        <Button className="h-11 rounded-full" onClick={() => setEditing("new")}><Plus />New question</Button>
      </div>
      <PillTabs label="Subject" value={subject} onChange={reset(setSubject)} options={[{ value: "all", label: "All" }, ...SUBJECTS.map((s) => ({ value: s.id, label: s.label }))]} />
      {list.isPending ? (
        <Skeleton className="h-40 rounded-3xl" />
      ) : list.isError ? (
        <Panel><p role="alert" className="text-destructive">Couldn't load questions. Please refresh.</p></Panel>
      ) : list.data.rows.length === 0 ? (
        <EmptyState icon={ListChecks} title="No questions found" body={search ? "Try a different search." : "Add one with New question or Bulk import."} />
      ) : (
        <ul className="grid grid-cols-1 gap-3">
          {list.data.rows.map((q) => (
            <li key={q.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 rounded-3xl bg-card p-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{subjectLabel(q.subject)} · {q.topic} · {q.difficulty}{q.passage_id ? " · passage" : ""}</p>
                <p className="mt-1 line-clamp-2 break-words"><MathText text={q.question_text} /></p>
              </div>
              <Button variant="secondary" size="sm" className="rounded-full" onClick={() => setEditing(q)} aria-label="Edit question"><Pencil />Edit</Button>
            </li>
          ))}
        </ul>
      )}
      {list.data && list.data.count > PAGE && (
        <div className="flex items-center justify-between gap-2">
          <Button variant="secondary" className="rounded-full" disabled={page === 0} onClick={() => setPage(page - 1)} aria-label="Previous page"><ChevronLeft /></Button>
          <span className="text-sm tabular-nums">Page {page + 1} of {pages} · {list.data.count} questions</span>
          <Button variant="secondary" className="rounded-full" disabled={page + 1 >= pages} onClick={() => setPage(page + 1)} aria-label="Next page"><ChevronRight /></Button>
        </div>
      )}
      <Dialog open={editing !== null} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent className="max-h-[90vh] w-[calc(100%-2rem)] overflow-y-auto rounded-3xl sm:max-w-2xl">
          {editing !== null && <QuestionEditor key={editing === "new" ? "new" : editing.id} question={editing === "new" ? null : editing} onClose={() => setEditing(null)} />}
        </DialogContent>
      </Dialog>
    </>
  );
}

const pill = (on: boolean) => cn("h-10 shrink-0 rounded-full px-4 text-sm font-medium", on ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-secondary/70");

function QuestionEditor({ question, onClose }: { question: Question | null; onClose: () => void }) {
  const qc = useQueryClient();
  const [d, setD] = useState<QuestionDraft>(() => ({
    subject: (question?.subject as Subject | undefined) ?? "math",
    topic: question?.topic ?? TOPICS.math[0] ?? "",
    difficulty: (question?.difficulty as QuestionDraft["difficulty"] | undefined) ?? "medium",
    question_text: question?.question_text ?? "",
    choices: Array.isArray(question?.choices) ? question.choices.map(String) : ["", "", "", ""],
    correct_index: question?.correct_index ?? 0,
    explanation: question?.explanation ?? "",
  }));
  const [err, setErr] = useState<string | null>(null);
  const set = <K extends keyof QuestionDraft>(k: K, v: QuestionDraft[K]) => setD((x) => ({ ...x, [k]: v }));
  const done = (msg: string) => { qc.invalidateQueries({ queryKey: ["admin-questions"] }); qc.invalidateQueries({ queryKey: ["question-counts"] }); toast.success(msg); onClose(); };

  const save = useMutation({
    mutationFn: async (data: QuestionDraft) => {
      const row = { ...data, explanation: data.explanation || null };
      const { error } = question ? await supabase.from("questions").update(row).eq("id", question.id) : await supabase.from("questions").insert({ ...row, source_tag: "admin" });
      if (error) throw error;
    },
    onSuccess: () => done(question ? "Question saved" : "Question added"),
    onError: (e) => setErr(`Couldn't save: ${e.message}`),
  });
  const remove = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("questions").delete().eq("id", question?.id ?? "");
      if (error) throw error;
    },
    onSuccess: () => done("Question deleted"),
    onError: (e) => setErr(`Couldn't delete: ${e.message}`),
  });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const r = QuestionDraft.safeParse(d);
    if (!r.success) return setErr(firstIssue(r.error));
    setErr(null);
    save.mutate(r.data);
  }

  return (
    <form onSubmit={submit} className="grid min-w-0 gap-5" noValidate>
      <DialogHeader>
        <DialogTitle>{question ? "Edit question" : "New question"}</DialogTitle>
        <DialogDescription>Write math between dollar signs, like $x^2 + 1$. The preview shows how students will see it.</DialogDescription>
      </DialogHeader>
      <fieldset className="grid gap-2"><legend className="mb-2 text-sm font-medium">Subject</legend>
        <div className="flex flex-wrap gap-2">{SUBJECTS.map((s) => <button key={s.id} type="button" aria-pressed={d.subject === s.id} className={pill(d.subject === s.id)} onClick={() => setD((x) => ({ ...x, subject: s.id, topic: TOPICS[s.id].includes(x.topic) ? x.topic : TOPICS[s.id][0] ?? "" }))}>{s.label}</button>)}</div>
      </fieldset>
      <fieldset className="grid gap-2"><legend className="mb-2 text-sm font-medium">Topic</legend>
        <div className="flex flex-wrap gap-2">{TOPICS[d.subject].map((t) => <button key={t} type="button" aria-pressed={d.topic === t} className={pill(d.topic === t)} onClick={() => set("topic", t)}>{t}</button>)}</div>
      </fieldset>
      <fieldset className="grid gap-2"><legend className="mb-2 text-sm font-medium">Difficulty</legend>
        <div className="flex flex-wrap gap-2">{(["easy", "medium", "hard"] as const).map((v) => <button key={v} type="button" aria-pressed={d.difficulty === v} className={cn(pill(d.difficulty === v), "capitalize")} onClick={() => set("difficulty", v)}>{v}</button>)}</div>
      </fieldset>
      <div className="grid gap-2">
        <Label htmlFor="q-text">Question</Label>
        <Textarea id="q-text" rows={4} className="rounded-2xl" value={d.question_text} onChange={(e) => set("question_text", e.target.value)} />
        {d.question_text.trim() && <div className="rounded-2xl bg-secondary px-4 py-3 text-sm"><span className="sr-only">Preview: </span><MathText text={d.question_text} /></div>}
      </div>
      <fieldset className="grid gap-2"><legend className="mb-2 text-sm font-medium">Choices (tap a letter to mark the correct answer)</legend>
        {d.choices.map((c, i) => (
          <div key={i} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2">
            <button type="button" aria-pressed={d.correct_index === i} aria-label={`Mark ${LETTERS[i]} correct`} className={cn("h-10 w-10 rounded-full text-sm font-bold", d.correct_index === i ? "bg-lime text-accent-foreground ring-2 ring-primary" : "bg-secondary")} onClick={() => set("correct_index", i)}>{LETTERS[i]}</button>
            <div className="min-w-0">
              <Input aria-label={`Choice ${LETTERS[i]}`} className="h-11 rounded-2xl" value={c} onChange={(e) => set("choices", d.choices.map((x, j) => (j === i ? e.target.value : x)))} />
              {c.includes("$") && <p className="mt-1 px-2 text-sm text-muted-foreground"><MathText text={c} /></p>}
            </div>
            <Button type="button" variant="ghost" size="icon" className="rounded-full" disabled={d.choices.length <= 2} aria-label={`Remove choice ${LETTERS[i]}`} onClick={() => setD((x) => ({ ...x, choices: x.choices.filter((_, j) => j !== i), correct_index: x.correct_index === i ? 0 : x.correct_index > i ? x.correct_index - 1 : x.correct_index }))}><X /></Button>
          </div>
        ))}
        {d.choices.length < 5 && <Button type="button" variant="secondary" className="w-fit rounded-full" onClick={() => set("choices", [...d.choices, ""])}><Plus />Add choice</Button>}
      </fieldset>
      <div className="grid gap-2">
        <Label htmlFor="q-expl">Explanation (shown after answering)</Label>
        <Textarea id="q-expl" rows={3} className="rounded-2xl" value={d.explanation ?? ""} onChange={(e) => set("explanation", e.target.value)} />
      </div>
      {err && <p role="alert" className="text-sm text-destructive">{err}</p>}
      <div className="flex flex-wrap justify-between gap-2">
        {question ? (
          <AlertDialog>
            <AlertDialogTrigger asChild><Button type="button" variant="destructive" className="rounded-full" disabled={remove.isPending}><Trash2 />Delete</Button></AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete this question?</AlertDialogTitle>
                <AlertDialogDescription>Students' past answers to it are deleted too. This can't be undone.</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={() => remove.mutate()} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        ) : <span />}
        <div className="flex gap-2">
          <Button type="button" variant="secondary" className="rounded-full" onClick={onClose}>Cancel</Button>
          <Button type="submit" className="rounded-full" disabled={save.isPending}>{save.isPending ? "Saving…" : "Save"}</Button>
        </div>
      </div>
    </form>
  );
}

/* ---------- Bulk import ---------- */

const EXAMPLE = JSON.stringify([{ subject: "math", topic: "Algebra", difficulty: "easy", question: "If $3x + 2 = 11$, what is $x$?", choices: ["2", "3", "4", "5"], correct: "B", explanation: "Subtract 2, then divide by 3." }], null, 2);

function BulkImport({ onDone }: { onDone: () => void }) {
  const qc = useQueryClient();
  const [text, setText] = useState("");
  const { rows, errors } = useMemo(() => parseImport(text), [text]);
  const save = useMutation({
    mutationFn: async () => {
      // Insert in chunks so a big paste doesn't hit request size limits.
      for (let i = 0; i < rows.length; i += 100) {
        const { error } = await supabase.from("questions").insert(rows.slice(i, i + 100).map((r) => ({ ...r, explanation: r.explanation || null, source_tag: "admin-import" })));
        if (error) throw new Error(`${error.message} (first ${i} saved)`);
      }
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["admin-questions"] }); qc.invalidateQueries({ queryKey: ["question-counts"] }); toast.success(`Imported ${rows.length} questions`); setText(""); onDone(); },
    onError: (e) => toast.error(`Import failed: ${e.message}`),
  });

  return (
    <>
      <Panel>
        <h2 className="flex items-center gap-2 text-lg font-semibold"><FileUp className="h-5 w-5" />Paste questions</h2>
        <p className="mt-2 text-sm text-muted-foreground">Copy rows from a spreadsheet with these columns in order: <span className="font-medium text-foreground">{IMPORT_COLUMNS.join(", ")}</span>. A header row is fine. Or paste a JSON list like the example.</p>
        <details className="mt-3 text-sm"><summary className="cursor-pointer font-medium">JSON example</summary><pre className="mt-2 overflow-x-auto rounded-2xl bg-secondary p-3 text-xs">{EXAMPLE}</pre></details>
        <Label htmlFor="bulk" className="sr-only">Questions to import</Label>
        <Textarea id="bulk" rows={10} className="mt-4 rounded-2xl font-mono text-xs" placeholder="Paste here" value={text} onChange={(e) => setText(e.target.value)} />
        {text.trim() && (
          <div className="mt-4 grid gap-3" aria-live="polite">
            <p className="text-sm"><span className="font-semibold">{rows.length}</span> ready{errors.length > 0 && <>, <span className="font-semibold text-destructive">{errors.length} with problems</span>. Fix them before importing.</>}</p>
            {errors.length > 0 && <ul className="grid max-h-48 gap-1 overflow-y-auto rounded-2xl bg-destructive/10 p-3 text-sm text-destructive">{errors.map((e) => <li key={e}>{e}</li>)}</ul>}
            <Button className="w-fit rounded-full" disabled={rows.length === 0 || errors.length > 0 || save.isPending} onClick={() => save.mutate()}>{save.isPending ? "Importing…" : `Import ${rows.length} question${rows.length === 1 ? "" : "s"}`}</Button>
          </div>
        )}
      </Panel>
      {rows.length > 0 && errors.length === 0 && (
        <Panel>
          <h2 className="text-lg font-semibold">Preview</h2>
          <ol className="mt-3 grid gap-4">
            {rows.slice(0, 5).map((q, i) => (
              <li key={i} className="min-w-0 rounded-2xl bg-secondary p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{subjectLabel(q.subject)} · {q.topic} · {q.difficulty}</p>
                <p className="mt-1 break-words"><MathText text={q.question_text} /></p>
                <ul className="mt-2 grid gap-1 text-sm">{q.choices.map((c, j) => <li key={j} className={cn(j === q.correct_index && "font-semibold")}>{LETTERS[j]}. <MathText text={c} />{j === q.correct_index && " ✓"}</li>)}</ul>
              </li>
            ))}
          </ol>
          {rows.length > 5 && <p className="mt-3 text-sm text-muted-foreground">…and {rows.length - 5} more.</p>}
        </Panel>
      )}
    </>
  );
}

/* ---------- Question packs ---------- */

type PackInfo = Awaited<ReturnType<typeof listPacks>>[number];

function Packs() {
  const qc = useQueryClient();
  const packs = useQuery({ queryKey: ["packs"], queryFn: () => listPacks(), staleTime: Infinity });
  const loadAll = useMutation({
    mutationFn: async () => {
      for (const p of packs.data ?? []) await loadPack({ data: p.id }).catch((e: Error) => { throw new Error(`${p.title}: ${e.message}`); });
    },
    onSuccess: () => toast.success(`All ${packs.data?.length ?? 0} packs are up to date`),
    onError: (e) => toast.error(`Stopped at ${e.message}. Packs before it were loaded; try again.`),
    onSettled: () => { for (const key of ["pack-count", "admin-questions", "question-counts"]) qc.invalidateQueries({ queryKey: [key] }); },
  });
  return (
    <>
      <Panel>
        <h2 className="flex items-center gap-2 text-lg font-semibold"><PackageCheck className="h-5 w-5" />Question packs</h2>
        <p className="mt-2 text-sm text-muted-foreground">Ready-made sets that ship with the site. Load adds them to the question bank; after an update, Load again to refresh them. Students' answers are kept.</p>
        <Button className="mt-4 rounded-full" disabled={loadAll.isPending || !packs.data} onClick={() => loadAll.mutate()}>{loadAll.isPending ? "Loading all packs…" : "Load or update all packs"}</Button>
      </Panel>
      {packs.isPending ? <Skeleton className="h-28 rounded-3xl" /> : packs.isError ? <Panel><p className="text-destructive">Couldn't load the pack list.</p></Panel> : packs.data.map((p) => <PackRow key={p.id} pack={p} />)}
    </>
  );
}

function PackRow({ pack }: { pack: PackInfo }) {
  const qc = useQueryClient();
  const total = pack.total;
  const loaded = useQuery({
    queryKey: ["pack-count", pack.id],
    queryFn: async () => {
      const { count, error } = await supabase.from("questions").select("id", { count: "exact", head: true }).eq("source_tag", pack.id);
      if (error) throw error;
      return count ?? 0;
    },
  });
  const load = useMutation({
    mutationFn: () => loadPack({ data: pack.id }),
    onSuccess: () => { for (const key of [["pack-count", pack.id], ["admin-questions"], ["question-counts"]]) qc.invalidateQueries({ queryKey: key }); toast.success(`${pack.title} loaded`); },
    onError: (e) => toast.error(`Couldn't load: ${e.message}`),
  });
  const n = loaded.data ?? 0;
  return (
    <Panel>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-semibold">{pack.title} <span className="text-sm font-normal text-muted-foreground">· {subjectLabel(pack.subject)} · {total} questions</span></h3>
          <p className="mt-1 text-sm text-muted-foreground">{pack.description}</p>
          <p className="mt-1 text-sm">{loaded.isPending ? "Checking…" : n === 0 ? "Not loaded" : n === total ? "Loaded ✓" : `${n} of ${total} loaded`}</p>
        </div>
        <Button className="rounded-full" disabled={load.isPending || loaded.isPending} onClick={() => load.mutate()}>{load.isPending ? "Loading…" : n === 0 ? "Load" : "Update"}</Button>
      </div>
    </Panel>
  );
}

/* ---------- Feedback ---------- */

function Students() {
  const [q, setQ] = useState("");
  const list = useQuery({
    queryKey: ["admin-users"],
    queryFn: () => allRows((from, to) => supabase.rpc("admin_users").order("created_at", { ascending: false }).order("id").range(from, to)),
    retry: false,
  });
  if (list.isPending) return <Skeleton className="h-40 rounded-3xl" />;
  if (list.isError) return <Panel><p className="font-semibold">Student list isn't set up yet</p><p className="mt-1 text-sm text-muted-foreground">Run <code>drizzle/migrations/0006_admin_users.sql</code> in the Supabase SQL editor, then refresh.</p></Panel>;
  const term = q.trim().toLowerCase();
  const rows = term ? list.data.filter((u) => u.email.toLowerCase().includes(term) || (u.name ?? "").toLowerCase().includes(term)) : list.data;
  return (
    <Panel>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">{list.data.length} student{list.data.length === 1 ? "" : "s"}</h2>
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input aria-label="Search students" placeholder="Search email or name" value={q} onChange={(e) => setQ(e.target.value)} className="pl-9" />
        </div>
      </div>
      {rows.length === 0 ? <p className="mt-4 text-sm text-muted-foreground">No students match.</p> : (
        <ul className="mt-4 divide-y divide-border">
          {rows.map((u) => (
            <li key={u.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3">
              <div className="min-w-0">
                <a href={`mailto:${u.email}`} className="block break-all font-medium underline-offset-4 hover:underline">{u.email}</a>
                {u.name && <p className="text-sm text-muted-foreground">{u.name}</p>}
              </div>
              <p className="text-sm tabular-nums text-muted-foreground">
                {Number(u.answers)} answers · joined {new Date(u.created_at).toLocaleDateString()}{u.last_seen_at ? ` · seen ${new Date(u.last_seen_at).toLocaleDateString()}` : ""}
              </p>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}

function Feedback() {
  const list = useQuery({
    queryKey: ["admin-feedback"],
    queryFn: async () => {
      const { data, error } = await supabase.from("feedback").select("*").order("created_at", { ascending: false }).limit(200);
      if (error) throw error;
      return data ?? [];
    },
  });
  if (list.isPending) return <Skeleton className="h-40 rounded-3xl" />;
  if (list.isError) return <Panel><p role="alert" className="text-destructive">Couldn't load feedback. Please refresh.</p></Panel>;
  if (list.data.length === 0) return <EmptyState icon={Inbox} title="No feedback yet" body="Messages students send from the feedback button show up here." />;
  return (
    <ul className="grid grid-cols-1 gap-3">
      {list.data.map((f) => (
        <li key={f.id} className="min-w-0 rounded-3xl bg-card p-5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
            {f.rating != null && <span className="flex items-center gap-0.5 text-foreground" aria-label={`${f.rating} out of 5`}>{Array.from({ length: 5 }, (_, i) => <Star key={i} className={cn("h-4 w-4", i < (f.rating ?? 0) ? "fill-current" : "opacity-30")} />)}</span>}
            <time dateTime={f.created_at}>{new Date(f.created_at).toLocaleString()}</time>
            {f.page && <span>on {f.page}</span>}
          </div>
          <p className="mt-2 whitespace-pre-wrap break-words"><MessageSquare className="mr-2 inline h-4 w-4 text-muted-foreground" />{f.message}</p>
          {f.email && <a href={`mailto:${f.email}`} className="mt-2 inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4"><Mail className="h-4 w-4" />{f.email}</a>}
        </li>
      ))}
    </ul>
  );
}

/** Trap of the Day over the last 30 days: who played, shared, came from a share and went on to sign up. */
function TrapStats() {
  const q = useQuery({ queryKey: ["trap-report"], retry: false, queryFn: async () => { const { data, error } = await supabase.rpc("trap_report"); if (error) throw error; return data ?? []; } });
  if (!q.data) return null;
  const sum = (k: "plays" | "shares" | "visits" | "starts") => q.data.reduce((n, d) => n + d[k], 0);
  const [plays, shares, visits, starts] = [sum("plays"), sum("shares"), sum("visits"), sum("starts")];
  return (
    <Panel>
      <h2 className="text-lg font-semibold">Trap of the Day, last 30 days</h2>
      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[["Played", plays, `${q.data[0]?.plays ?? 0} today`], ["Shared", shares, plays ? `1 in ${shares ? Math.round(plays / shares) : "–"} players. Aim for 1 in 20` : ""], ["Came from a share", visits, shares ? `${(visits / shares).toFixed(1)} per share` : ""], ["Tapped the quick check", starts, plays ? `${Math.round((starts / plays) * 100)}% of players` : ""]].map(([t, n, note]) => <li key={t} className="rounded-2xl bg-secondary p-4"><p className="text-sm text-muted-foreground">{t}</p><p className="text-3xl font-bold tabular-nums">{n}</p><p className="text-xs text-muted-foreground">{note}</p></li>)}
      </ul>
    </Panel>
  );
}

type GameReport = { games: { game: string; plays: number; shares: number; visits: number; starts: number }[]; ledges: { ledge: number; passed: number; fell: number }[]; types: { type: string; n: number }[] };
const GAME_NAMES: Record<string, string> = { climb: "The Climb", bait: "Set a Trap", type: "ACT types", unofficial: "Unofficial ACT" };

/** The other games over the last 30 days, and the ledges that get the most people: those make the next videos. */
function GameStats() {
  const q = useQuery({ queryKey: ["game-report"], retry: false, queryFn: async () => { const { data, error } = await supabase.rpc("game_report"); if (error) throw error; return data as GameReport; } });
  if (!q.data) return null;
  const { games, ledges, types } = q.data;
  const worst = ledges.filter((l) => l.passed + l.fell >= 20).map((l) => ({ ...l, pct: Math.round((l.fell / (l.passed + l.fell)) * 100) })).sort((a, b) => b.pct - a.pct).slice(0, 5);
  return (
    <Panel>
      <h2 className="text-lg font-semibold">Games, last 30 days</h2>
      {games.length === 0 ? <p className="mt-2 text-muted-foreground">Nobody has played yet.</p> : (
        <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[34rem] text-left tabular-nums [&_td]:pr-4">
          <thead className="text-sm text-muted-foreground"><tr>{["Game", "Played", "Shared", "Friends who came", "Tapped sign up"].map((h) => <th key={h} className="py-2 pr-4 font-medium">{h}</th>)}</tr></thead>
          <tbody>{games.map((g) => <tr key={g.game} className="border-t border-border"><th className="py-2 pr-4 font-semibold">{GAME_NAMES[g.game] ?? g.game}</th><td>{g.plays}</td><td>{g.shares}{g.plays > 0 && <span className="text-sm text-muted-foreground"> · {Math.round((g.shares / g.plays) * 100)}%</span>}</td><td>{g.visits}</td><td>{g.starts}</td></tr>)}</tbody>
        </table></div>
      )}
      {worst.length > 0 && <><h3 className="mt-5 font-semibold">Ledges that get the most people</h3><ul className="mt-2 grid gap-1">{worst.map((l) => <li key={l.ledge}><span className="font-semibold tabular-nums">{l.pct}%</span> <span className="text-muted-foreground">Ledge {l.ledge}: {LEDGES[l.ledge - 1]?.question}</span></li>)}</ul></>}
      {types.length > 0 && <p className="mt-5 text-muted-foreground"><span className="font-semibold text-foreground">Types so far:</span> {types.map((t) => `${t.type} ${t.n}`).join(", ")}</p>}
    </Panel>
  );
}

/* ---------- Question reports ---------- */

function Reports() {
  const qc = useQueryClient();
  const q = useQuery({
    queryKey: ["question-reports"],
    queryFn: async () => {
      const { data, error } = await supabase.from("question_reports").select("id, message, created_at, question_id, questions(question_text, subject, source_tag)").eq("resolved", false).order("created_at").limit(200);
      if (error) throw error;
      return data ?? [];
    },
  });
  const close = useMutation({
    mutationFn: async (v: { id: string; question: string; fixed: boolean }) => {
      if (v.fixed) {
        const { error } = await supabase.from("questions").update({ fixed_on: new Date().toISOString().slice(0, 10) }).eq("id", v.question);
        if (error) throw error;
      }
      const { error } = await supabase.from("question_reports").update({ resolved: true }).eq("id", v.id);
      if (error) throw error;
    },
    onSuccess: (_, v) => { toast.success(v.fixed ? "Closed. Students now see that it was fixed." : "Closed."); void qc.invalidateQueries({ queryKey: ["question-reports"] }); void qc.invalidateQueries({ queryKey: ["admin-stats"] }); },
    onError: () => toast.error("That didn't save. If you chose Fixed, check that migration 0015 has been run."),
  });
  if (q.isPending) return <Skeleton className="h-40 rounded-3xl" />;
  if (q.isError) return <Panel><p>Couldn't load the reports. Refresh to try again.</p></Panel>;
  if (q.data.length === 0) return <EmptyState icon={Inbox} title="No open reports" body="When a student reports a problem with a question, it shows up here." />;
  return (
    <ul className="grid grid-cols-1 gap-3">
      {q.data.map((r) => (
        <li key={r.id} className="min-w-0 rounded-3xl bg-card p-5">
          <p className="whitespace-pre-wrap break-words text-lg">{r.message}</p>
          <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{r.questions?.source_tag ?? "No set"}: {r.questions?.question_text}</p>
          <p className="mt-3 text-sm text-muted-foreground">Correct the question in the Questions tab first, then mark it fixed here.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button className="rounded-full" disabled={close.isPending} onClick={() => close.mutate({ id: r.id, question: r.question_id, fixed: true })}>I fixed it</Button>
            <Button variant="secondary" className="rounded-full" disabled={close.isPending} onClick={() => close.mutate({ id: r.id, question: r.question_id, fixed: false })}>Nothing was wrong</Button>
          </div>
        </li>
      ))}
    </ul>
  );
}

/* ---------- ACT Talk ---------- */

const talkQueueQuery = queryOptions({
  queryKey: ["talk", "queue"],
  queryFn: async () => {
    const { data, error } = await supabase.rpc("talk_queue");
    if (error) throw error;
    return data ?? [];
  },
  retry: false,
});

/** First posts and reported posts, waiting for a yes or no. */
function TalkQueue() {
  const qc = useQueryClient();
  const queue = useQuery(talkQueueQuery);
  const decide = useMutation({
    mutationFn: async (v: { post: string; action: "keep" | "remove" | "ban" }) => {
      const { error } = await supabase.rpc("talk_moderate", v);
      if (error) throw error;
    },
    onSuccess: (_, v) => { toast.success(v.action === "keep" ? "It's up." : v.action === "remove" ? "Taken down." : "Banned, and all their posts are down."); void qc.invalidateQueries({ queryKey: ["talk"] }); },
    onError: () => toast.error("That didn't save. Try again."),
  });
  if (queue.isPending) return <Skeleton className="h-40 rounded-3xl" />;
  if (queue.isError) return <Panel><p className="font-semibold">ACT Talk isn't set up yet</p><p className="mt-1 text-sm text-muted-foreground">Run <code>drizzle/migrations/0009_talk_it_out.sql</code> in the Supabase SQL editor, then refresh. Students don't see any of it until then.</p></Panel>;
  if (queue.data.length === 0) return <EmptyState icon={Inbox} title="Nothing to check" body="Each student's first 3 posts, posts that look off, and every reported post wait here for you." />;
  return (
    <ul className="grid grid-cols-1 gap-3">
      {queue.data.map((p) => (
        <li key={p.id} className="min-w-0 rounded-3xl bg-card p-5">
          <p className="flex flex-wrap items-center gap-2 text-sm">
            <span className="font-semibold">{p.nickname}</span>
            <span className="text-muted-foreground">{p.kind === "reply" ? "Reply" : KIND_LABEL[p.kind as keyof typeof KIND_LABEL]}</span>
            {p.first_post && <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold">New poster: check the nickname too</span>}
            {p.deleted && <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold">Deleted by its author</span>}
            {p.reports > 0 && <span className="rounded-full tone-weak px-2.5 py-0.5 text-xs font-semibold">Reported {p.reports === 1 ? "once" : `${p.reports} times`}{p.status === "live" ? ", still up" : ", hidden"}</span>}
            <time dateTime={p.created_at} className="ml-auto text-muted-foreground">{new Date(p.created_at).toLocaleString()}</time>
          </p>
          <p className="mt-3 whitespace-pre-wrap break-words text-lg">{p.body}</p>
          <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">Question: {p.question_text}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button className="rounded-full" disabled={decide.isPending} onClick={() => decide.mutate({ post: p.id, action: "keep" })}>{p.deleted ? "It was fine" : p.status === "pending" ? "Approve" : "Keep it"}</Button>
            <Button variant="secondary" className="rounded-full" disabled={decide.isPending} onClick={() => decide.mutate({ post: p.id, action: "remove" })}>Take it down</Button>
            <Button variant="ghost" className="rounded-full text-destructive" disabled={decide.isPending} onClick={() => window.confirm(`Ban ${p.nickname}? All their posts come down and they can't post again.`) && decide.mutate({ post: p.id, action: "ban" })}>Ban {p.nickname}</Button>
          </div>
        </li>
      ))}
    </ul>
  );
}
