import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, HandHeart, Lock, MessagesSquare } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState, PageTitle, Panel, PillTabs, SegmentedBar } from "@/components/act/ui";
import { QUESTION_SELECT, QuestionCard } from "@/components/practice/QuestionCard";
import { answerKeys } from "@/lib/queries";
import { APP_NAME, subjectLabel } from "@/config/app";
import { HELPER_AT, KIND_LABEL, talkFeedQuery, talkMeQuery, type FeedSort } from "@/lib/talk";

const DESCRIPTION = "Explain how you solved a question, or ask about one that has you stuck.";
const SORTS: { value: FeedSort; label: string; empty: string }[] = [
  { value: "new", label: "Newest", empty: "Answer a practice question, then open Talk it out under it to write the first post." },
  { value: "helpful", label: "Most helpful", empty: "Posts students marked as helpful show up here." },
  { value: "unanswered", label: "Needs an answer", empty: "Nobody is waiting on an answer right now." },
];

export const Route = createFileRoute("/_authenticated/talk")({
  validateSearch: (s: Record<string, unknown>): { sort?: FeedSort; q?: string } => ({
    ...(SORTS.some((x) => x.value === s["sort"]) ? { sort: s["sort"] as FeedSort } : {}),
    ...(typeof s["q"] === "string" && /^[0-9a-f-]{36}$/i.test(s["q"]) ? { q: s["q"] } : {}),
  }),
  head: () => ({ meta: [{ title: `ACT Talk — ${APP_NAME}` }, { name: "description", content: DESCRIPTION }, { property: "og:title", content: `ACT Talk — ${APP_NAME}` }, { property: "og:description", content: DESCRIPTION }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Talk,
});

function Talk() {
  const { q } = Route.useSearch();
  const me = useQuery(talkMeQuery);
  if (me.isPending) return <Skeleton className="h-96 rounded-3xl" />;
  if (!me.data) return <div><PageTitle title="ACT Talk" icon={MessagesSquare} /><EmptyState icon={MessagesSquare} title="ACT Talk isn't open yet" body="Check back soon." /></div>;
  return q ? <OneQuestion id={q} /> : <Feed helped={me.data.helped} nickname={me.data.nickname} />;
}

function Feed({ helped, nickname }: { helped: number; nickname: string | null }) {
  const { sort = "new" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const feed = useQuery(talkFeedQuery(sort));
  return (
    <div>
      <PageTitle title="ACT Talk" icon={MessagesSquare} subtitle={DESCRIPTION} />
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="grid min-w-0 content-start gap-4">
          <PillTabs label="Sort posts" value={sort} onChange={(v) => void navigate({ search: { sort: v }, replace: true })} options={SORTS} />
          {feed.isPending ? (
            <div className="grid gap-3">{[0, 1, 2].map((k) => <Skeleton key={k} className="h-28 rounded-3xl" />)}</div>
          ) : feed.isError ? (
            <Panel className="grid justify-items-start gap-3"><p>Couldn't load the posts.</p><Button variant="secondary" className="rounded-full" onClick={() => void feed.refetch()}>Try again</Button></Panel>
          ) : feed.data.length === 0 ? (
            <EmptyState icon={MessagesSquare} title="Nothing here yet" body={SORTS.find((s) => s.value === sort)?.empty ?? ""} action={<Button asChild className="rounded-full"><Link to="/practice">Practice a question</Link></Button>} />
          ) : (
            <ul className="grid gap-3">
              {feed.data.map((p) => (
                <li key={p.id}>
                  <Link to="/talk" search={{ q: p.question_id }} className="lift grid gap-2 rounded-3xl bg-card p-5 focus-visible:outline-2 focus-visible:outline-ring sm:p-6">
                    <span className="flex flex-wrap gap-x-2 text-sm text-muted-foreground"><span className="font-semibold text-foreground">{p.nickname}</span>{p.kind === "stuck" ? KIND_LABEL.stuck : KIND_LABEL.solved}<span className="ml-auto">{subjectLabel(p.subject)}, {p.topic}</span></span>
                    {p.answered ? (
                      <span className="line-clamp-3 whitespace-pre-wrap break-words">{p.body}</span>
                    ) : (
                      <span className="flex items-center gap-2 font-medium"><Lock aria-hidden="true" className="h-4 w-4 shrink-0" />Try the question to read this</span>
                    )}
                    <span className="flex gap-4 text-sm text-muted-foreground"><span className="inline-flex items-center gap-1.5"><HandHeart aria-hidden="true" className="h-4 w-4" />Helped {p.helped}</span><span>{p.replies} {p.replies === 1 ? "reply" : "replies"}</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
        <aside className="grid content-start gap-4">
          <Panel>
            <h2 className="font-semibold">{nickname ?? "Your nickname"}</h2>
            {nickname ? (
              <>
                <p className="mt-1 mb-4 text-sm text-muted-foreground">{helped >= HELPER_AT ? `You've helped ${helped} people. Helper badge earned.` : `${helped} of ${HELPER_AT} people helped for the Helper badge.`}</p>
                <SegmentedBar value={Math.min(100, (helped / HELPER_AT) * 100)} segments={HELPER_AT} label="Helper badge progress" />
              </>
            ) : (
              <p className="mt-1 text-sm text-muted-foreground">You pick one when you write your first post.</p>
            )}
          </Panel>
          <Panel>
            <h2 className="font-semibold">Before you post</h2>
            <ul className="mt-3 grid gap-2 text-sm text-muted-foreground">
              <li>Be kind. Everyone here is studying for the same test.</li>
              <li>Leave out names, schools, phone numbers and social accounts.</li>
              <li>We read your first 3 posts before others see them, and any post that looks off. One report hides a post until we check it.</li>
            </ul>
            <Link to="/terms" className="mt-3 inline-block py-1 text-sm font-medium underline underline-offset-4">Full rules</Link>
          </Panel>
        </aside>
      </div>
    </div>
  );
}

function OneQuestion({ id }: { id: string }) {
  const { user } = Route.useRouteContext();
  const question = useQuery({
    queryKey: ["talk-question", id],
    queryFn: async () => {
      const [q, tried] = await Promise.all([
        supabase.from("questions").select(QUESTION_SELECT).eq("id", id).maybeSingle(),
        supabase.from("attempts").select("id", { count: "exact", head: true }).eq("user_id", user.id).eq("question_id", id),
      ]);
      if (q.error) throw q.error;
      if (tried.error) throw tried.error;
      const key = q.data ? (await answerKeys([id])).get(id) ?? null : null;
      return { q: q.data ? { ...q.data, key } : null, tried: (tried.count ?? 0) > 0 };
    },
    staleTime: Infinity, // Answering it here must not restart the card.
    gcTime: 0, // Coming back later must notice the answer.
  });
  return (
    <div className="mx-auto max-w-3xl">
      <Link to="/talk" className="mb-4 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" />ACT Talk</Link>
      <h1 className="sr-only">Talk about this question</h1>
      {question.isPending ? (
        <Skeleton className="h-96 rounded-3xl" />
      ) : question.isError ? (
        <Panel className="grid justify-items-start gap-3"><p>Couldn't load the question.</p><Button variant="secondary" className="rounded-full" onClick={() => void question.refetch()}>Try again</Button></Panel>
      ) : !question.data.q ? (
        <EmptyState icon={MessagesSquare} title="That question is gone" body="It may have been replaced." />
      ) : (
        <>
          {!question.data.tried && <p className="mb-3 text-sm text-muted-foreground">Answer it first, then you'll see what others wrote.</p>}
          <ul><QuestionCard q={question.data.q} userId={user.id} revealed={question.data.tried} startOpen mode="untimed" /></ul>
        </>
      )}
    </div>
  );
}
