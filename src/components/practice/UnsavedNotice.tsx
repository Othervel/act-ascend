import { CloudOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/act/ui";
import { flush, useUnsaved } from "@/lib/save-queue";

/** Says so when answers are still waiting on this device, with a way to try again now. */
export function UnsavedNotice({ userId }: { userId: string }) {
  const n = useUnsaved(userId);
  if (n === 0) return null;
  return (
    <Panel role="status" className="flex flex-wrap items-center justify-between gap-3 ring-2 ring-destructive/40">
      <div className="flex min-w-0 flex-1 basis-60 gap-3">
        <CloudOff aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
        <div>
          <p className="font-semibold">{n === 1 ? "1 answer isn't saved yet" : `${n} answers aren't saved yet`}</p>
          <p className="mt-1 text-sm text-muted-foreground">{n === 1 ? "It's" : "They're"} kept on this device and will save when you're back online. Until then your scores don't include {n === 1 ? "it" : "them"}.</p>
        </div>
      </div>
      <Button variant="secondary" className="rounded-full" onClick={() => void flush(userId)}>Try now</Button>
    </Panel>
  );
}
