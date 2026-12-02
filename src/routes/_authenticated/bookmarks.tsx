import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowRight, Bookmark, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState, PageTitle, Panel } from "@/components/act/ui";
import { MathText } from "@/components/act/MathText";
import { APP_NAME, subjectLabel } from "@/config/app";

export const Route = createFileRoute("/_authenticated/bookmarks")({
  head: () => ({ meta: [{ title: `Bookmarks — ${APP_NAME}` }, { name: "description", content: "Questions you saved." }, { property: "og:title", content: `Bookmarks — ${APP_NAME}` }, { property: "og:description", content: "Questions you saved." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Bookmarks,
});

function Bookmarks() {
  const { user } = Route.useRouteContext();
  const qc = useQueryClient();
  const key = ["bookmarks", user.id];
  const list = useQuery({
    queryKey: key,
    queryFn: async () => {
      const { data, error } = await supabase.from("bookmarks").select("question_id, created_at, questions(subject, topic, question_text)").eq("user_id", user.id).order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });

  async function remove(questionId: string) {
    const { error } = await supabase.from("bookmarks").delete().eq("user_id", user.id).eq("question_id", questionId);
    if (error) {
      toast.error("Couldn't remove the bookmark.");
      return;
    }
    await qc.invalidateQueries({ queryKey: key });
  }

  const rows = list.data ?? [];
  return (
    <div>
      <PageTitle title="Bookmarks" icon={Bookmark} subtitle="Questions you saved while practicing.">
        {rows.length > 0 && (
          <Button asChild className="rounded-full">
            <Link to="/practice/session" search={{ subject: "all", topic: "all", difficulty: "mixed", count: 50, mode: "bookmarks" }}>Practice these <ArrowRight /></Link>
          </Button>
        )}
      </PageTitle>
      {list.isPending ? (
        <Skeleton className="h-64 rounded-3xl" />
      ) : list.isError ? (
        <Panel><p className="text-destructive">Couldn't load your bookmarks. Refresh to try again.</p></Panel>
      ) : rows.length === 0 ? (
        <EmptyState icon={Bookmark} title="No bookmarks yet" body="Tap the bookmark icon on any question to save it here." action={<Button asChild className="rounded-full"><Link to="/practice">Go to Practice</Link></Button>} />
      ) : (
        <ul className="grid gap-3">
          {rows.map((b) => (
            <li key={b.question_id}>
              <Panel className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-muted-foreground">{subjectLabel(b.questions?.subject ?? "")} · {b.questions?.topic}</p>
                  <MathText text={b.questions?.question_text ?? ""} className="mt-1 line-clamp-2" />
                </div>
                <Button variant="ghost" size="icon" aria-label="Remove bookmark" onClick={() => remove(b.question_id)}><Trash2 /></Button>
              </Panel>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
