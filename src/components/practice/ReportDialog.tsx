import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

/** Tell the admins something is wrong with a question: a typo, a wrong key, a confusing explanation. */
export function ReportDialog({ open, onOpenChange, userId, questionId }: { open: boolean; onOpenChange: (open: boolean) => void; userId: string; questionId: string }) {
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  async function send() {
    const text = message.trim();
    if (!text) return;
    setSending(true);
    const { error } = await supabase.from("question_reports").insert({ user_id: userId, question_id: questionId, message: text.slice(0, 1000) });
    setSending(false);
    if (error) { toast.error(error.code === "P0001" ? error.message : "Couldn't send the report. Try again."); return; }
    toast.success("Report sent. Thanks for flagging it.");
    setMessage("");
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-3xl sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Report a problem</DialogTitle>
          <DialogDescription>A typo, a wrong answer key, an explanation that doesn't make sense. Say what you noticed.</DialogDescription>
        </DialogHeader>
        <Textarea value={message} onChange={(e) => setMessage(e.target.value)} maxLength={1000} rows={4} placeholder="Choice C is also correct because…" aria-label="What's wrong with this question" className="rounded-2xl" />
        <DialogFooter>
          <Button variant="ghost" className="rounded-full" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button className="rounded-full" disabled={!message.trim() || sending} onClick={send}>{sending ? "Sending…" : "Send report"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
