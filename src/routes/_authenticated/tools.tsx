import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BookOpen, ChevronDown, ChevronRight, Layers, PenLine, PlayCircle, Shuffle, Sigma, type LucideIcon } from "lucide-react";
import { LessonCard } from "@/components/act/LessonCard";
import { LESSONS } from "@/config/lessons";
import { Button } from "@/components/ui/button";
import { EmptyState, PageTitle, Panel, PillTabs } from "@/components/act/ui";
import { MathText } from "@/components/act/MathText";
import { APP_NAME, SUBJECTS, TOPICS } from "@/config/app";
import { MATH_FORMULAS } from "@/config/formulas";
import { GRAMMAR_RULES } from "@/config/grammar";
import { comeBack, dueCards, markCard, readCards, writeCards } from "@/lib/cards";
import { cn } from "@/lib/utils";

const DESCRIPTION = "Math formulas, English grammar rules and flashcards.";

export const Route = createFileRoute("/_authenticated/tools")({
  head: () => ({ meta: [{ title: `Study tools — ${APP_NAME}` }, { name: "description", content: DESCRIPTION }, { property: "og:title", content: `Study tools — ${APP_NAME}` }, { property: "og:description", content: DESCRIPTION }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  validateSearch: (s: Record<string, unknown>): { tool?: Tool; topic?: string } => ({
    ...(typeof s["tool"] === "string" && TOOLS.some((t) => t.id === s["tool"]) ? { tool: s["tool"] as Tool } : {}),
    ...(typeof s["topic"] === "string" ? { topic: s["topic"] } : {}),
  }),
  // Re-mount on a new link (e.g. from quick search) so the right sheet and topic open.
  component: function ToolsPage() {
    const search = Route.useSearch();
    const { user } = Route.useRouteContext();
    return <Tools userId={user.id} key={`${search.tool}:${search.topic}`} initial={search.tool ?? "math"} topic={search.topic} />;
  },
});

type Tool = "math" | "grammar" | "cards" | "lessons";
const TOOLS: { id: Tool; title: string; blurb: string; icon: LucideIcon }[] = [
  { id: "math", title: "Math", blurb: "Formulas by topic", icon: Sigma },
  { id: "grammar", title: "Grammar", blurb: "English rules by topic", icon: PenLine },
  { id: "cards", title: "Flashcards", blurb: "Flip to test yourself", icon: Layers },
  { id: "lessons", title: "Lessons", blurb: "Videos with summaries", icon: PlayCircle },
];

function Tools({ userId, initial, topic }: { userId: string; initial: Tool | null; topic?: string | undefined }) {
  const [open, setOpen] = useState<Tool | null>(initial);
  return (
    <div>
      <PageTitle title="Study tools" icon={BookOpen} />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {TOOLS.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-expanded={open === t.id}
            aria-controls={`tool-${t.id}`}
            onClick={() => setOpen(open === t.id ? null : t.id)}
            className={cn("lift animate-rise grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-3xl p-5 text-left", open === t.id ? "bg-primary text-primary-foreground" : "bg-card hover:bg-secondary")}
          >
            <span className={cn("flex h-12 w-12 items-center justify-center rounded-full bg-lime text-accent-foreground", open === t.id && "dark:bg-black dark:text-lime")}><t.icon className="h-5 w-5" /></span>
            <span className="min-w-0">
              <span className="block text-lg font-semibold">{t.title}</span>
              <span className="block text-sm opacity-75">{t.blurb}</span>
            </span>
            <ChevronDown className={cn("h-5 w-5 transition-transform", open === t.id && "rotate-180")} />
          </button>
        ))}
      </div>
      {open && (
        <div id={`tool-${open}`} className="mt-4 grid grid-cols-1 gap-4">
          {open === "math" && <MathSheet initial={topic} />}
          {open === "grammar" && <GrammarSheet initial={topic} />}
          {open === "cards" && <Flashcards userId={userId} />}
          {open === "lessons" && SUBJECTS.map((sub) => (
            <Panel key={sub.id}>
              <h2 className="mb-3 text-lg font-semibold">{sub.label}</h2>
              <div className="grid gap-2">{LESSONS.filter((l) => l.subject === sub.id).map((l) => <LessonCard key={l.youtubeId} lesson={l} compact />)}</div>
            </Panel>
          ))}
        </div>
      )}
    </div>
  );
}

const tabs = (names: string[]) => names.map((n) => ({ value: n, label: n }));

function MathSheet({ initial }: { initial?: string | undefined }) {
  const [topic, setTopic] = useState(initial && TOPICS.math.includes(initial) ? initial : TOPICS.math[0] ?? "");
  const formulas = MATH_FORMULAS[topic] ?? [];
  return (
    <>
      <PillTabs label="Math topic" value={topic} onChange={setTopic} options={tabs(TOPICS.math)} />
      {formulas.length === 0 ? (
        <EmptyState icon={Sigma} title="Nothing here yet" body={`${topic} formulas haven't been added yet.`} />
      ) : (
        formulas.map((f) => (
          <Panel key={f.name}>
            <h2 className="font-semibold">{f.name}</h2>
            <div className="my-3 overflow-x-auto rounded-2xl bg-lime px-4 py-2 text-sm text-accent-foreground sm:text-lg"><MathText text={f.formula} /></div>
            <p className="text-sm text-muted-foreground"><MathText text={f.note} /></p>
          </Panel>
        ))
      )}
    </>
  );
}

function GrammarSheet({ initial }: { initial?: string | undefined }) {
  const [topic, setTopic] = useState(initial && TOPICS.english.includes(initial) ? initial : TOPICS.english[0] ?? "");
  return (
    <>
      <PillTabs label="English topic" value={topic} onChange={setTopic} options={tabs(TOPICS.english)} />
      {(GRAMMAR_RULES[topic] ?? []).map((r) => (
        <Panel key={r.name}>
          <h2 className="font-semibold">{r.name}</h2>
          <p className="mt-2">{r.rule}</p>
          <p className="mt-3 rounded-2xl bg-lime px-4 py-2 text-sm text-accent-foreground"><span className="font-semibold">Example: </span>{r.example}</p>
        </Panel>
      ))}
    </>
  );
}

type Card = { topic: string; front: string; back: string; note: string };
const DECKS: Record<"Math" | "English", Card[]> = {
  Math: Object.entries(MATH_FORMULAS).flatMap(([topic, fs]) => fs.map((f) => ({ topic, front: f.name, back: f.formula, note: f.note }))),
  English: Object.entries(GRAMMAR_RULES).flatMap(([topic, rs]) => rs.map((r) => ({ topic, front: r.name, back: r.rule, note: `Example: ${r.example}` }))),
};

const idOf = (c: Card) => `${c.topic}:${c.front}`;

/** Cards a student misses come back a few cards later and first thing next time; known ones wait longer each time. */
function Flashcards({ userId }: { userId: string }) {
  const [deck, setDeck] = useState<"Math" | "English">("Math");
  const cards = DECKS[deck];
  const [log, setLog] = useState(() => readCards(userId));
  const [queue, setQueue] = useState(() => dueCards(DECKS.Math.map(idOf), log));
  const [flipped, setFlipped] = useState(false);
  const card = cards.find((c) => idOf(c) === queue[0]);
  const show = (q: string[]) => { setQueue(q); setFlipped(false); };
  const pickDeck = (d: "Math" | "English") => { setDeck(d); show(dueCards(DECKS[d].map(idOf), log)); };
  const shuffled = (l: string[]) => l.map((v) => ({ v, r: Math.random() })).sort((x, y) => x.r - y.r).map((x) => x.v);
  function mark(known: boolean) {
    const id = queue[0];
    if (!id) return;
    const next = markCard(log, id, known);
    setLog(next);
    writeCards(userId, next);
    show(known ? queue.slice(1) : comeBack(queue));
  }

  return (
    <>
      <PillTabs label="Deck" value={deck} onChange={pickDeck} options={[{ value: "Math", label: "Math formulas" }, { value: "English", label: "Grammar rules" }]} />
      {!card ? (
        <EmptyState icon={Layers} title={cards.length ? "All caught up" : "No cards yet"} body={cards.length ? "Cards you know come back in a few days. Cards you miss come back sooner." : "This deck fills in as study notes are added."} action={cards.length > 0 && <Button className="rounded-full" onClick={() => show(shuffled(cards.map(idOf)))}>Go through them all anyway</Button>} />
      ) : (
        <>
          {/* The key gives each card a fresh, unturned element, so the next answer never shows while the old card turns back. */}
          <button type="button" aria-pressed={flipped} aria-label="Flip the card" onClick={() => setFlipped(!flipped)} className="flip-card block w-full rounded-3xl text-left outline-ring [perspective:1200px] focus-visible:outline-2 focus-visible:outline-offset-2">
            <span key={`${card.topic}:${card.front}`} className={cn("flip-card-inner grid min-h-64 grid-cols-1", flipped && "is-flipped")}>
              <span className="flip-face [grid-area:1/1] flex min-w-0 flex-col items-center justify-center gap-2 rounded-3xl bg-card p-6 text-center">
                <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{card.topic}</span>
                <span className="text-2xl font-bold">{card.front}</span>
                <span className="text-sm text-muted-foreground">Tap to flip</span>
              </span>
              <span className="flip-face flip-back [grid-area:1/1] flex min-w-0 flex-col items-center justify-center gap-3 rounded-3xl bg-lime p-6 text-center text-accent-foreground">
                <span className="w-full overflow-x-auto text-lg"><MathText text={card.back} /></span>
                <span className="text-sm opacity-80"><MathText text={card.note} /></span>
              </span>
            </span>
          </button>
          {/* The side facing up, read out on every flip and every new card. */}
          <div className="sr-only" aria-live="polite">{flipped ? <><MathText text={card.back} /> <MathText text={card.note} /></> : `${card.topic}: ${card.front}`}</div>
          {flipped ? (
            <div className="grid grid-cols-2 gap-2">
              <Button size="lg" variant="secondary" className="rounded-full" onClick={() => mark(false)}>Missed it</Button>
              <Button size="lg" className="rounded-full" onClick={() => mark(true)}>Knew it</Button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-medium tabular-nums">{queue.length} left{log[idOf(card)]?.box === 0 && ", missed before"}</span>
              <div className="flex gap-2">
                <Button variant="secondary" className="rounded-full" onClick={() => show(shuffled(queue))}><Shuffle />Shuffle</Button>
                <Button variant="secondary" className="rounded-full" disabled={queue.length < 2} onClick={() => show([...queue.slice(1), queue[0]!])}>Skip<ChevronRight /></Button>
              </div>
            </div>
          )}
        </>
      )}
    </>
  );
}
