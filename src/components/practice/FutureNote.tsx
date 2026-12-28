import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { StickyNote } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NOTE_MAX, notesQuery, saveNote } from "@/lib/notes";

/** The line a student left themselves last time, shown before they answer. */
export function NoteFromMe({ userId, questionId }: { userId: string; questionId: string }) {
  const note = useQuery(notesQuery(userId)).data?.get(questionId);
  if (!note) return null;
  return <p className="mb-4 flex gap-2 rounded-2xl border border-dashed border-border px-4 py-3 text-sm"><StickyNote aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" /><span className="min-w-0 break-words"><span className="font-semibold">Note from past you: </span>{note}</span></p>;
}

/** One line to leave after a miss. */
export function NoteToMe({ userId, questionId }: { userId: string; questionId: string }) {
  const qc = useQueryClient();
  const notes = useQuery(notesQuery(userId));
  const old = notes.data?.get(questionId) ?? "";
  const [text, setText] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  if (!notes.data) return null;
  const value = text ?? old;
  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const ok = await saveNote(userId, questionId, value);
    setSaving(false);
    if (!ok) { toast.error("Couldn't save your note. Try again."); return; }
    qc.setQueryData(notesQuery(userId).queryKey, (m) => { const n = new Map(m ?? []); if (value.trim()) n.set(questionId, value.trim()); else n.delete(questionId); return n; });
    setText(null);
    toast.success(value.trim() ? "Saved. You'll see it when this question comes back." : "Note removed.");
  }
  return (
    <form onSubmit={(e) => void save(e)} className="mt-4">
      <label htmlFor={`note-${questionId}`} className="text-sm font-semibold">Note to future you</label>
      <div className="mt-2 flex gap-2">
        <Input id={`note-${questionId}`} value={value} maxLength={NOTE_MAX} onChange={(e) => setText(e.target.value)} placeholder="Check the sign before you divide" className="h-11 min-w-0 rounded-full px-4" />
        <Button type="submit" variant="secondary" className="h-11 rounded-full" disabled={saving || value.trim() === old}>Save</Button>
      </div>
    </form>
  );
}
