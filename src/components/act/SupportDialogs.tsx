import { useState, type ReactNode } from "react";
import { Heart, Star } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { APP_NAME, DONATION_CASHTAGS } from "@/config/app";
import { cn } from "@/lib/utils";

const AMOUNTS = [5, 10, 25, 50];
const pill = (on: boolean) => cn("h-11 rounded-full px-5 text-sm font-semibold transition-colors", on ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-border");

/** Sends donors to Cash App with the amount filled in. Cash App has no recurring payments, so donations are one-time. */
export function DonateDialog({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [tag, setTag] = useState(DONATION_CASHTAGS[0] ?? "");
  const [amount, setAmount] = useState<number | null>(10);
  const [custom, setCustom] = useState("");
  const value = amount ?? Number(custom);
  const valid = Number.isFinite(value) && value >= 1 && value <= 10000;

  function donate() {
    toast.success("Thank you! Finish your donation in Cash App.");
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="w-[calc(100%-2rem)] rounded-3xl sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2"><Heart className="h-5 w-5" />Support {APP_NAME}</DialogTitle>
          <DialogDescription>{APP_NAME} is free for every student. Donations help keep it that way.</DialogDescription>
        </DialogHeader>
        <div role="group" aria-label="Send to" className="grid grid-cols-2 gap-2">
          {DONATION_CASHTAGS.map((t) => (
            <button key={t} type="button" aria-pressed={tag === t} onClick={() => setTag(t)} className={cn(pill(tag === t), "truncate px-3")}>${t}</button>
          ))}
        </div>
        <div role="group" aria-label="Amount" className="grid grid-cols-4 gap-2">
          {AMOUNTS.map((a) => (
            <button key={a} type="button" aria-pressed={amount === a} onClick={() => { setAmount(a); setCustom(""); }} className={pill(amount === a)}>${a}</button>
          ))}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="donate-custom">Other amount (USD)</Label>
          <Input id="donate-custom" type="number" min={1} max={10000} inputMode="decimal" placeholder="Enter an amount" className="h-11 rounded-2xl" value={custom} onChange={(e) => { setAmount(null); setCustom(e.target.value); }} />
        </div>
        <DialogFooter>
          {valid ? (
            <Button asChild className="h-12 w-full rounded-full text-base">
              <a href={`https://cash.app/$${tag}/${value}`} target="_blank" rel="noopener noreferrer" onClick={donate}><Heart />Donate ${value} with Cash App</a>
            </Button>
          ) : (
            <Button className="h-12 w-full rounded-full text-base" disabled><Heart />Donate</Button>
          )}
        </DialogFooter>
        <p className="text-center text-xs text-muted-foreground">Opens Cash App to send to ${tag}. You confirm the payment there.</p>
      </DialogContent>
    </Dialog>
  );
}

const feedbackSchema = z.object({
  rating: z.number().int().min(1).max(5).nullable(),
  message: z.string().trim().min(1, "Tell us a little about your experience").max(2000, "Keep it under 2000 characters"),
  email: z.union([z.literal(""), z.string().trim().email("Enter a valid email or leave it blank").max(200)]),
});

export function FeedbackDialog({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const r = feedbackSchema.safeParse({ rating, message, email });
    if (!r.success) return setErr(r.error.issues[0]?.message ?? "Check the form");
    setErr(null);
    setBusy(true);
    const { error } = await supabase.from("feedback").insert({ rating: r.data.rating, message: r.data.message, email: r.data.email || null, page: window.location.pathname.slice(0, 200) });
    setBusy(false);
    if (error) return setErr(error.code === "P0001" ? error.message : "Couldn't send your feedback. Please try again.");
    toast.success("Thanks for the feedback!");
    setRating(null);
    setMessage("");
    setEmail("");
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="w-[calc(100%-2rem)] rounded-3xl sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Share feedback</DialogTitle>
          <DialogDescription>Tell us what's working and what isn't. We read every message.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="grid gap-4" noValidate>
          <div role="radiogroup" aria-label="Rating" className="flex gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n} star${n > 1 ? "s" : ""}`} onClick={() => setRating(rating === n ? null : n)} className="rounded-full p-1.5 hover:bg-secondary">
                <Star className={cn("h-7 w-7", rating !== null && n <= rating ? "fill-lime-strong text-foreground" : "text-muted-foreground")} />
              </button>
            ))}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="feedback-message">Your feedback</Label>
            <Textarea id="feedback-message" rows={4} maxLength={2000} className="rounded-2xl" value={message} onChange={(e) => setMessage(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="feedback-email">Email (optional, if you'd like a reply)</Label>
            <Input id="feedback-email" type="email" autoComplete="email" className="h-11 rounded-2xl" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          {err && <p role="alert" className="text-sm text-destructive">{err}</p>}
          <Button type="submit" disabled={busy} className="h-12 rounded-full text-base">{busy ? "Sending…" : "Send feedback"}</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
