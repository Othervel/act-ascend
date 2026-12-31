import { trackPointer } from "@/components/act/ui";
import { cn } from "@/lib/utils";

/* Topographic rings for the closing panel, built once. */
const RINGS = Array.from({ length: 14 }, (_, k) => {
  const r = 50 + k * 46;
  return Array.from({ length: 49 }, (_, j) => {
    const a = (j / 48) * Math.PI * 2;
    const w = 1 + 0.09 * Math.sin(a * 3 + k * 0.7) + 0.05 * Math.sin(a * 5 - k);
    return `${j ? "L" : "M"}${(r * 1.35 * w * Math.cos(a)).toFixed(1)},${(r * w * Math.sin(a)).toFixed(1)}`;
  }).join(" ") + "Z";
});

/** A dark panel whose contour lines light up around the pointer. */
export function ContourPanel({ children, className }: { children: React.ReactNode; className?: string }) {
  const rings = (cls: string) => (
    <svg aria-hidden="true" className={cn("pointer-events-none absolute inset-0 h-full w-full", cls)} preserveAspectRatio="xMaxYMax slice" viewBox="-900 -560 1000 620">
      {RINGS.map((d) => <path key={d} d={d} fill="none" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />)}
    </svg>
  );
  return (
    <div data-contour onPointerMove={trackPointer} className={cn("group/contour relative overflow-hidden", className)}>
      {rings("stroke-white/10")}
      {rings("stroke-lime opacity-0 transition-opacity duration-500 [mask-image:radial-gradient(circle_220px_at_var(--px,50%)_var(--py,50%),black,transparent)] group-hover/contour:opacity-100 [@media(hover:none)]:opacity-100")}
      <div className="relative">{children}</div>
    </div>
  );
}
