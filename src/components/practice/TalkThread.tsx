import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Flag, HandHeart, MessagesSquare, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { KIND_LABEL, talkError, talkThreadQuery, useTalkMe, type TalkKind } from "@/lib/talk";
import { cn } from "@/lib/utils";

type Post = { id: string; parent_id: string | null; kind: string; body: string; status: string; nickname: string; helper: boolean; mine: boolean; helped: number; i_helped: boolean; created_at: string };

/** What students wrote about one question. Render it only once the student's answer is saved: the database shows nothing before that. */
export function TalkThread({ questionId, startOpen = false }: { questionId: string; startOpen?: boolean }) {
  const me = useTalkMe();
  const [open, setOpen] = useState(startOpen);
  const thread = useQuery({ ...talkThreadQuery(questionId), enabled: me !== null });
  if (!me) return null;
  const posts: Post[] = thread.data ?? [];
  const top = posts.filter((p) => !p.parent_id);
  return (
    <section aria-label="Talk it out" className="mt-4 rounded-2xl border border-border">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex min-h-12 w-full items-center gap-2 rounded-2xl px-4 text-left font-semibold transition-colors hover:bg-secondary">
        <MessagesSquare aria-hidden="true" className="h-4 w-4" />Talk it out
        <span className="ml-auto text-sm font-normal text-muted-foreground">{thread.isPending ? "" : top.length === 0 ? "Be the first" : `${top.length} ${top.length === 1 ? "post" : "posts"}`}</span>
      </button>
      {open && (
        <div className="grid gap-4 px-4 pb-4 pt-2">
          {thread.isError ? (
            <p className="text-sm">Couldn't load the talk. <button type="button" className="font-semibold underline underline-offset-4" onClick={() => void thread.refetch()}>Try again</button></p>
          ) : (
            <>
              {top.length > 0 && (
                <ul className="grid gap-3">
                  {top.map((p) => <TalkPost key={p.id} post={p} replies={posts.filter((r) => r.parent_id === p.id)} questionId={questionId} canPost={!me.banned} />)}
                </ul>
              )}
              {!me.banned && <Composer questionId={questionId} />}
            </>
          )}
        </div>
      )}
    </section>
  );
}

function TalkPost({ post, replies, questionId, canPost }: { post: Post; replies: Post[]; questionId: string; canPost: boolean }) {
  const [replying, setReplying] = useState(false);
  return (
    <li className="rounded-2xl bg-secondary p-4">
      <PostBody post={post} onReply={canPost && post.status === "live" ? () => setReplying(!replying) : undefined} />
      {replies.length > 0 && (
        <ul className="mt-3 grid gap-3 border-l-2 border-border pl-4">
          {[...replies].sort((a, b) => a.created_at.localeCompare(b.created_at)).map((r) => <li key={r.id}><PostBody post={r} /></li>)}
        </ul>
      )}
      {replying && <div className="mt-3"><Composer questionId={questionId} parent={post.id} onDone={() => setReplying(false)} /></div>}
    </li>
  );
}

function PostBody({ post, onReply }: { post: Post; onReply?: (() => void) | undefined }) {
  const qc = useQueryClient();
  const act = async (name: "talk_thank" | "talk_report" | "talk_delete", done?: string) => {
    const { error } = await supabase.rpc(name, { post: post.id });
    if (error) toast.error(talkError(error));
    else if (done) toast.success(done);
    void qc.invalidateQueries({ queryKey: ["talk"] });
  };
  const waiting = post.status !== "live";
  return (
    <>
      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
        <span className="font-semibold">{post.nickname}</span>
        {post.helper && <span className="rounded-full bg-lime px-2 py-0.5 text-xs font-semibold text-accent-foreground">Helper</span>}
        {post.kind !== "reply" && <span className="text-muted-foreground">{KIND_LABEL[post.kind as keyof typeof KIND_LABEL]}</span>}
        {waiting && <span className="rounded-full border border-border px-2 py-0.5 text-xs">{post.status === "pending" ? "Only you can see this until it's checked" : "Hidden while a report is checked"}</span>}
      </p>
      <p className="mt-1.5 whitespace-pre-wrap break-words">{post.body}</p>
      <div className="-mb-1 -ml-2 mt-1 flex flex-wrap items-center">
        {post.mine ? (
          <>
            {post.helped > 0 && <span className="px-2 text-sm text-muted-foreground">Helped {post.helped}</span>}
            <Button variant="ghost" size="sm" className="rounded-full text-muted-foreground" onClick={() => window.confirm("Delete this post and its replies?") && void act("talk_delete", "Post deleted.")}><Trash2 />Delete</Button>
          </>
        ) : (
          <Button variant="ghost" size="sm" aria-pressed={post.i_helped} className={cn("rounded-full", post.i_helped && "bg-lime text-accent-foreground hover:bg-lime-strong")} onClick={() => void act("talk_thank")}><HandHeart />This helped{post.helped > 0 ? ` ${post.helped}` : ""}</Button>
        )}
        {onReply && <Button variant="ghost" size="sm" className="rounded-full" onClick={onReply}>Reply</Button>}
        {!post.mine && <Button variant="ghost" size="sm" className="ml-auto rounded-full text-muted-foreground" onClick={() => window.confirm("Report this post? It's hidden until the admin checks it.") && void act("talk_report", "Reported. Thanks for looking out.")}><Flag />Report</Button>}
      </div>
    </>
  );
}

function Composer({ questionId, parent, onDone }: { questionId: string; parent?: string; onDone?: () => void }) {
  const me = useTalkMe();
  const qc = useQueryClient();
  const [kind, setKind] = useState<Exclude<TalkKind, "reply">>("solved");
  const [body, setBody] = useState("");
  const [name, setName] = useState("");
  const [problem, setProblem] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const id = parent ?? questionId;
  const needsName = !me?.nickname;

  async function send(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setProblem(null);
    const joined = needsName ? await supabase.rpc("talk_join", { name }) : null;
    const res = joined?.error ? joined : await supabase.rpc("talk_post", { q: questionId, kind: parent ? "reply" : kind, body, ...(parent ? { parent } : {}) });
    setSending(false);
    void qc.invalidateQueries({ queryKey: ["talk"] });
    if (res.error) { setProblem(talkError(res.error)); return; }
    setBody("");
    toast.success(res.data === "pending" ? "Sent. We read your first post before others see it." : "Posted.");
    onDone?.();
  }

  return (
    <form onSubmit={(e) => void send(e)} className="grid gap-3">
      {!parent && (
        <div role="group" aria-label="Kind of post" className="flex flex-wrap gap-2">
          {(["solved", "stuck"] as const).map((k) => (
            <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)} className={cn("min-h-10 rounded-full px-4 text-sm font-medium transition-colors", kind === k ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-border")}>{KIND_LABEL[k]}</button>
          ))}
        </div>
      )}
      <div className="grid gap-1.5">
        <Label htmlFor={`talk-${id}`} className="sr-only">{parent ? "Your reply" : KIND_LABEL[kind]}</Label>
        <Textarea id={`talk-${id}`} value={body} onChange={(e) => setBody(e.target.value)} maxLength={800} rows={3} className="rounded-2xl" placeholder={parent ? "Write a reply" : kind === "solved" ? "What did you notice first? What did you do next?" : "Which step loses you?"} />
        <p className="text-xs text-muted-foreground">Name answers by what they say, not their letter: letters change between sets.</p>
      </div>
      {needsName && (
        <div className="grid gap-1.5">
          <Label htmlFor={`nick-${id}`}>Pick a nickname</Label>
          <Input id={`nick-${id}`} value={name} onChange={(e) => setName(e.target.value)} maxLength={18} autoComplete="off" className="max-w-64 rounded-xl" placeholder="MathOwl" />
          <p className="text-xs text-muted-foreground">This is the only thing others see about you. Not your real name. You can't change it later.</p>
        </div>
      )}
      {problem && <p role="alert" className="text-sm font-medium text-destructive">{problem}</p>}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">Be kind. No links, contact details or real test questions.</p>
        <Button type="submit" className="rounded-full" disabled={sending || body.trim().length < 10 || (needsName && name.trim().length < 3)}>{sending ? "Sending…" : parent ? "Reply" : "Post"}</Button>
      </div>
    </form>
  );
}
