import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Download, Settings, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { TEXT_SIZES, setAskConfidence, setFocusPractice, setPredictFirst, setTextSize, useAskConfidence, useFocusPractice, usePredictFirst, useTextSize } from "@/lib/comfort";
import { preview, setSoundPref, SOUND_GROUPS, useMuted, useSoundPrefs } from "@/lib/sfx";
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { PageTitle, Panel, PillTabs } from "@/components/act/ui";
import { useTheme } from "@/lib/theme";
import { ProfileForm } from "@/components/act/ProfileForm";
import { profileDefaults } from "@/lib/profile-form";
import { supabase } from "@/integrations/supabase/client";
import { profileQuery } from "@/lib/queries";
import { deleteAccount, exportMyData, remindersReady } from "@/lib/account";
import { APP_NAME } from "@/config/app";

export const Route = createFileRoute("/_authenticated/settings")({
  head: () => ({ meta: [{ title: `Settings — ${APP_NAME}` }, { name: "description", content: "Your goals and account settings." }, { property: "og:title", content: `Settings — ${APP_NAME}` }, { property: "og:description", content: "Your goals and account settings." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  const { user } = Route.useRouteContext();
  const profile = useQuery(profileQuery(user.id));
  const [busy, setBusy] = useState<"export" | "delete" | null>(null);
  const p = profile.data;

  async function download() {
    setBusy("export");
    try {
      const data = await exportMyData(user.id);
      const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
      const a = Object.assign(document.createElement("a"), { href: url, download: `act-ascend-data-${new Date().toISOString().slice(0, 10)}.json` });
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      toast.error("Couldn't export your data. Please try again.");
    }
    setBusy(null);
  }

  async function signOut() {
    const { error } = await supabase.auth.signOut();
    // Signing out everywhere needs the internet. Without it, still sign out of this device, which may be shared.
    if (error) await supabase.auth.signOut({ scope: "local" });
  }

  async function remove() {
    setBusy("delete");
    try {
      await deleteAccount();
      await supabase.auth.signOut({ scope: "local" });
    } catch {
      toast.error("Couldn't delete your account. Please try again.");
      setBusy(null);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-4">
      <PageTitle title="Settings" icon={Settings} />
      <Panel>
        <h2 className="mb-5 text-lg font-semibold">Your goals</h2>
        {p && (
          <ProfileForm
            key={p.created_at}
            userId={user.id}
            defaults={profileDefaults(p)}
            submitLabel="Save changes"
            onSaved={() => toast.success("Saved")}
          />
        )}
      </Panel>
      <ThemePanel />
      <ComfortPanel />
      <PracticePanel />
      <ReminderPanel userId={user.id} />
      <SoundPanel />
      <Panel className="flex flex-wrap items-center justify-between gap-4">
        <div><p className="font-semibold">Signed in</p><p className="text-sm text-muted-foreground">{user.email}</p></div>
        <Button className="rounded-full" onClick={() => void signOut()}>Sign out</Button>
      </Panel>
      <Panel className="flex flex-wrap items-center justify-between gap-4">
        <div><p className="font-semibold">Download your data</p><p className="text-sm text-muted-foreground">Your profile, answers, bookmarks, plan and feedback as a JSON file.</p></div>
        <Button variant="outline" className="rounded-full" disabled={busy !== null} onClick={download}><Download />{busy === "export" ? "Preparing…" : "Download"}</Button>
      </Panel>
      <Panel className="flex flex-wrap items-center justify-between gap-4">
        <div><p className="font-semibold">Delete account</p><p className="text-sm text-muted-foreground">Permanently removes your account and everything in it.</p></div>
        <AlertDialog>
          <AlertDialogTrigger asChild><Button variant="destructive" className="rounded-full" disabled={busy !== null}><Trash2 />{busy === "delete" ? "Deleting…" : "Delete account"}</Button></AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete your account?</AlertDialogTitle>
              <AlertDialogDescription>This permanently deletes your profile, answers, bookmarks, study plan, ACT Talk posts and feedback. It can't be undone.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={remove} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete forever</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </Panel>
    </div>
  );
}

function ThemePanel() {
  const { theme, setTheme } = useTheme();
  return (
    <Panel className="flex flex-wrap items-center justify-between gap-4">
      <div><p className="font-semibold">Appearance</p><p className="text-sm text-muted-foreground">Saved on this device.</p></div>
      <PillTabs label="Theme" value={theme} onChange={setTheme} options={[{ value: "light", label: "Light" }, { value: "dark", label: "Dark" }, { value: "system", label: "System" }]} />
    </Panel>
  );
}

function SwitchRow({ id, title, body, checked, onChange }: { id: string; title: string; body: string; checked: boolean; onChange: (on: boolean) => void }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <Label htmlFor={id} className="grid gap-0.5"><span className="font-semibold">{title}</span><span className="text-sm font-normal text-muted-foreground">{body}</span></Label>
      <Switch id={id} checked={checked} onCheckedChange={onChange} />
    </div>
  );
}

function ComfortPanel() {
  const size = useTextSize();
  const focus = useFocusPractice();
  return (
    <Panel className="grid grid-cols-1 gap-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><p className="font-semibold">Text size</p><p className="text-sm text-muted-foreground">Bigger text everywhere, on this device.</p></div>
        <PillTabs label="Text size" value={size} onChange={setTextSize} options={TEXT_SIZES} />
      </div>
      <SwitchRow id="focus-mode" title="Distraction-free practice" body="Hide the menus while you answer questions." checked={focus} onChange={setFocusPractice} />
    </Panel>
  );
}

function PracticePanel() {
  return (
    <Panel className="grid grid-cols-1 gap-5" aria-labelledby="practice-prefs">
      <div><h2 id="practice-prefs" className="font-semibold">While you practice</h2><p className="text-sm text-muted-foreground">Saved on this device.</p></div>
      <SwitchRow id="ask-confidence" title="Ask how sure I am" body="Answer with Sure, Think so or Guessing. Lucky guesses come back for review, and Analytics shows how well your confidence matches your results." checked={useAskConfidence()} onChange={setAskConfidence} />
      <SwitchRow id="predict-first" title="Predict first" body="Cover the answer choices until you've thought of an answer." checked={usePredictFirst()} onChange={setPredictFirst} />
    </Panel>
  );
}

function SoundPanel() {
  const [muted, setMuted] = useMuted();
  const prefs = useSoundPrefs();
  return (
    <Panel className="grid grid-cols-1 gap-5" aria-labelledby="sound-prefs">
      <div><h2 id="sound-prefs" className="font-semibold">Sound and vibration</h2><p className="text-sm text-muted-foreground">Both start off. Saved on this device.</p></div>
      <SwitchRow id="sounds" title="Sounds" body="Short tones made in your browser." checked={!muted} onChange={(on) => { setMuted(!on); if (on) preview("chime"); }} />
      <SwitchRow id="vibration" title="Vibration" body="On phones that support it." checked={prefs.vibration} onChange={(on) => { setSoundPref("vibration", on); if (on) navigator.vibrate?.(20); }} />
      <div className="border-t border-border pt-4">
        <fieldset disabled={muted && !prefs.vibration} className="grid gap-4 disabled:opacity-50">
          <legend className="mb-3 text-sm font-semibold">Use them for</legend>
          {SOUND_GROUPS.map((g) => (
            <SwitchRow key={g.id} id={`sound-${g.id}`} title={g.label} body={g.body} checked={prefs[g.id]} onChange={(on) => { setSoundPref(g.id, on); if (on) preview(g.sample); }} />
          ))}
        </fieldset>
      </div>
    </Panel>
  );
}

/** Email nudges. Hidden until the site can send email and migration 0010 is applied. */
function ReminderPanel({ userId }: { userId: string }) {
  const qc = useQueryClient();
  const key = ["email-reminder", userId];
  const ready = useQuery({ queryKey: ["reminders-ready"], queryFn: () => remindersReady(), staleTime: Infinity, retry: false });
  const on = useQuery({
    queryKey: key,
    enabled: ready.data === true,
    retry: false,
    queryFn: async () => {
      const { data, error } = await supabase.from("email_reminders").select("user_id").eq("user_id", userId).maybeSingle();
      if (error) throw error;
      return data !== null;
    },
  });
  if (!on.isSuccess) return null;
  async function change(next: boolean) {
    qc.setQueryData(key, next);
    const { error } = next ? await supabase.from("email_reminders").insert({ user_id: userId }) : await supabase.from("email_reminders").delete().eq("user_id", userId);
    if (error) { qc.setQueryData(key, !next); toast.error("Couldn't change your reminders."); }
  }
  return (
    <Panel>
      <SwitchRow id="email-reminders" title="Practice reminders by email" body="One email in the afternoon on days you haven't practiced. They stop after 5 in a row or once your test has passed." checked={on.data} onChange={(v) => void change(v)} />
    </Panel>
  );
}
