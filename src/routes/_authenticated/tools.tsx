import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BookOpen, ChevronDown, Sigma } from "lucide-react";
import { EmptyState, PageTitle, Panel } from "@/components/act/ui";
import { MathText } from "@/components/act/MathText";
import { APP_NAME, TOPICS } from "@/config/app";
import { MATH_FORMULAS } from "@/config/formulas";
import { cn } from "@/lib/utils";

const DESCRIPTION = "Math formulas by topic, with more study tools on the way.";

export const Route = createFileRoute("/_authenticated/tools")({
  head: () => ({ meta: [{ title: `Study tools — ${APP_NAME}` }, { name: "description", content: DESCRIPTION }, { property: "og:title", content: `Study tools — ${APP_NAME}` }, { property: "og:description", content: DESCRIPTION }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Tools,
});

function Tools() {
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState("Algebra");
  const formulas = MATH_FORMULAS[topic] ?? [];

  return (
    <div>
      <PageTitle title="Study tools" icon={BookOpen} />
      <button
        type="button"
        aria-expanded={open}
        aria-controls="math-tool"
        onClick={() => setOpen(!open)}
        className={cn(
          "grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-3xl p-5 text-left transition-transform active:scale-[0.99] sm:max-w-sm",
          open ? "bg-primary text-primary-foreground" : "bg-card hover:bg-secondary",
        )}
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-lime text-accent-foreground"><Sigma className="h-5 w-5" /></span>
        <span className="min-w-0">
          <span className="block text-lg font-semibold">Math</span>
          <span className="block truncate text-sm opacity-75">Formulas by topic</span>
        </span>
        <ChevronDown className={cn("h-5 w-5 transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <div id="math-tool" className="mt-4 grid gap-4">
          <div role="tablist" aria-label="Math topic" className="flex gap-2 overflow-x-auto pb-1">
            {TOPICS.math.map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={topic === t}
                onClick={() => setTopic(t)}
                className={cn("h-10 shrink-0 rounded-full px-5 text-sm font-medium transition-colors", topic === t ? "bg-primary text-primary-foreground" : "bg-card hover:bg-secondary")}
              >
                {t}
              </button>
            ))}
          </div>
          {formulas.length === 0 ? (
            <EmptyState icon={Sigma} title="Nothing here yet" body={`${topic} formulas haven't been added yet.`} />
          ) : (
            formulas.map((f) => (
              <Panel key={f.name}>
                <h2 className="font-semibold">{f.name}</h2>
                <div className="my-3 overflow-x-auto rounded-2xl bg-lime px-4 py-2 text-lg text-accent-foreground"><MathText text={f.formula} /></div>
                <p className="text-sm text-muted-foreground"><MathText text={f.note} /></p>
              </Panel>
            ))
          )}
        </div>
      )}
    </div>
  );
}
