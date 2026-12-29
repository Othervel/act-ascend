import { BadgeCheck } from "lucide-react";

/** On questions corrected after a student's report. */
export function FixedLabel({ on }: { on: string | null | undefined }) {
  if (!on) return null;
  return <p className="mb-3 inline-flex items-center gap-1.5 text-xs text-muted-foreground"><BadgeCheck aria-hidden="true" className="h-4 w-4" />Reported, checked and fixed on {new Date(`${on}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</p>;
}
