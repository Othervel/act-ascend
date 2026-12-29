import { useMemo } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Pencil } from "@/components/act/games";
import { TYPES } from "@/content/act-types";
import { practiceType } from "@/lib/act-type";
import type { LearnAttempt } from "@/lib/learning";

/** The student's type, worked out again from their own answers each time. A Ghost until there are enough of them. */
export function TypeCard({ learn }: { learn: readonly LearnAttempt[] }) {
  const r = useMemo(() => practiceType(learn), [learn]), info = TYPES[r.type];
  return (
    <section aria-labelledby="type-title" className="animate-rise flex items-center gap-4 rounded-3xl p-5 text-[#141414] sm:gap-6 sm:p-6" style={{ background: info.color }}>
      <Pencil pose={r.type} className="w-24 shrink-0 sm:w-28" />
      <div className="min-w-0">
        <p className="text-sm font-semibold">Your ACT type</p>
        <h2 id="type-title" className="display-wide text-4xl">{r.type}</h2>
        <p className="mt-1 font-semibold">{info.name}</p>
        <p className="mt-1">{r.type === "GONE" ? r.why[0] : info.line}</p>
        {r.type !== "GONE" && <Link to="/type" className="mt-2 inline-flex min-h-8 items-center gap-1 font-semibold underline underline-offset-4">See why and send it<ArrowRight className="h-4 w-4" /></Link>}
      </div>
    </section>
  );
}
