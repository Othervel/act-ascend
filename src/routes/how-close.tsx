import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { SiteFooter, SiteHeader } from "@/components/act/SiteChrome";
import { APP_NAME, SHARE_IMAGE_META, SITE_URL } from "@/config/app";

const TITLE = `How close are our score estimates? — ${APP_NAME}`;
const DESCRIPTION = "We save our guess before test day, then compare it with the real ACT scores students choose to share.";

export const Route = createFileRoute("/how-close")({
  head: () => ({
    meta: [{ title: TITLE }, { name: "description", content: DESCRIPTION }, { property: "og:title", content: TITLE }, { property: "og:description", content: DESCRIPTION }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }, ...SHARE_IMAGE_META],
    links: [{ rel: "canonical", href: `${SITE_URL}/how-close` }],
  }),
  component: HowClose,
});

type Report = { students: number; average_miss: number; within_2: number; in_range: number };

function HowClose() {
  const q = useQuery({ queryKey: ["guess-report"], retry: false, queryFn: async () => { const { data, error } = await supabase.rpc("guess_report"); if (error) throw error; return data as Report | null; } });
  const r = q.data;
  return (
    <main id="main" className="min-h-screen overflow-x-clip bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-4xl px-5 pb-20 pt-8">
        <h1 className="display-wide text-[2.25rem] sm:text-6xl">We grade ourselves, too.</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">Before each student's test we save our best guess at their score. After it, they can choose to tell us the real one. This is how close we were.</p>
        <section aria-live="polite" className="mt-10">
          {r ? (
            <>
              <dl className="grid gap-3 sm:grid-cols-3">
                {[[`${r.average_miss} points`, "Our average miss"], [`${r.within_2}%`, "Within 2 points"], [`${r.in_range}%`, "Inside our likely range"]].map(([n, t]) => <div key={t} className="rounded-3xl bg-card p-6"><dt className="text-sm text-muted-foreground">{t}</dt><dd className="display-wide mt-2 text-4xl tabular-nums">{n}</dd></div>)}
              </dl>
              <p className="mt-4 text-sm text-muted-foreground">From {r.students} students who shared a score. Scores are what students told us, not checked with ACT, and students who share may not be typical.</p>
            </>
          ) : (
            <p className="rounded-3xl bg-card p-6 text-lg">{q.isPending ? "Checking our results." : "Not enough results yet. We'll publish our grade once at least 50 students have shared a real score, good or bad."}</p>
          )}
        </section>
        <h2 className="mt-12 text-2xl font-bold">How it works</h2>
        <ol className="mt-4 grid max-w-2xl list-decimal gap-2 pl-5">
          <li>In the week before your test, we save our latest estimate. It locks when test day starts.</li>
          <li>When your scores come back, you can add your real composite. It's up to you.</li>
          <li>Only totals appear here. Never a name, and never one student's score.</li>
        </ol>
        <Button asChild size="lg" className="mt-10 h-12 rounded-full px-6 text-base"><Link to="/auth" search={{ mode: "signup" }}>Get your estimate free</Link></Button>
      </div>
      <SiteFooter />
    </main>
  );
}
