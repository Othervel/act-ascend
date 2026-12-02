import { useState } from "react";
import { ChevronDown, ExternalLink, Play } from "lucide-react";
import type { Lesson } from "@/config/lessons";
import { cn } from "@/lib/utils";

/**
 * A YouTube lesson with our own summary. Nothing loads from YouTube until the student taps play, and the
 * privacy-enhanced player sets no cookies before playback. `compact` starts folded, for use under answers.
 */
export function LessonCard({ lesson, compact = false }: { lesson: Lesson; compact?: boolean }) {
  const [open, setOpen] = useState(!compact);
  const [playing, setPlaying] = useState(false);
  const watchUrl = `https://www.youtube.com/watch?v=${lesson.youtubeId}`;

  return (
    <div className={cn("rounded-2xl", compact ? "bg-secondary" : "")}>
      {compact && (
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex w-full items-center gap-2 px-4 py-3 text-left text-sm font-semibold">
          <Play className="h-4 w-4 shrink-0" />
          <span className="min-w-0 flex-1">Lesson: {lesson.title}</span>
          <ChevronDown className={cn("h-4 w-4 shrink-0 transition-transform", open && "rotate-180")} />
        </button>
      )}
      {open && (
        <div className={cn("grid gap-3", compact && "px-4 pb-4")}>
          {!compact && <h2 className="text-lg font-semibold">{lesson.title}</h2>}
          <div className="relative aspect-video overflow-hidden rounded-2xl bg-primary">
            {playing ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${lesson.youtubeId}?autoplay=1&rel=0`}
                title={lesson.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            ) : (
              <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${lesson.title}`} className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-primary-foreground">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-lime text-accent-foreground"><Play className="ml-1 h-7 w-7" /></span>
                <span className="px-4 text-center text-sm opacity-80">Play video (loads from YouTube)</span>
              </button>
            )}
          </div>
          <a href={watchUrl} target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-1.5 text-sm font-medium underline underline-offset-4">
            <ExternalLink className="h-4 w-4" />Open on YouTube
          </a>
          <div>
            <p className="mb-2 text-sm font-semibold">Summary</p>
            <ul className="grid list-disc gap-1.5 pl-5 text-sm leading-relaxed">
              {lesson.summary.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
