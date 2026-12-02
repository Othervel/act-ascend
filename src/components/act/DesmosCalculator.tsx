import { useState } from "react";
import { Calculator, X } from "lucide-react";
import { cn } from "@/lib/utils";

/** Toggle button + Desmos graphing calculator panel. The frame loads on first open and stays mounted so work persists between questions. */
export function useDesmosCalculator() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const button = (
    <button
      type="button"
      aria-expanded={open}
      aria-controls="desmos-calculator"
      onClick={() => { setOpen(!open); setLoaded(true); }}
      className={cn("inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors", open ? "bg-primary text-primary-foreground" : "bg-card hover:bg-secondary")}
    >
      <Calculator className="h-4 w-4" />Calculator
    </button>
  );

  const panel = loaded ? (
    <section id="desmos-calculator" hidden={!open} aria-label="Desmos graphing calculator" className="overflow-hidden rounded-3xl bg-card lg:sticky lg:top-6 lg:self-start">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-5 py-3">
        <h2 className="truncate font-semibold">Graphing calculator</h2>
        <button type="button" aria-label="Close calculator" onClick={() => setOpen(false)} className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary hover:bg-border"><X className="h-4 w-4" /></button>
      </div>
      <iframe src="https://www.desmos.com/calculator" title="Desmos graphing calculator" className="block h-[70vh] min-h-[420px] w-full border-0 lg:h-[560px]" />
    </section>
  ) : null;

  return { button, panel, open };
}
