import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Download, Settings, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { PageTitle, Panel, PillTabs } from "@/components/act/ui";
import { useTheme } from "@/lib/theme";
import { ProfileForm } from "@/components/act/ProfileForm";
import { supabase } from "@/integrations/supabase/client";
import { profileQuery } from "@/lib/queries";
import { deleteAccount, exportMyData } from "@/lib/account";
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

  async function remove() {
    setBusy("delete");
    try {
      await deleteAccount();
      await supabase.auth.signOut();
    } catch {
      toast.error("Couldn't delete your account. Please try again.");
      setBusy(null);
    }
  }

  return (
    <div className="grid gap-4">
      <PageTitle title="Settings" icon={Settings} />
      <Panel>
        <h2 className="mb-5 text-lg font-semibold">Your goals</h2>
        {p && (
          <ProfileForm
            key={p.created_at}
            userId={user.id}
            defaults={{ name: p.name ?? "", test_date: p.test_date ?? "", target_score: String(p.target_score ?? 30), daily_goal: String(p.daily_goal), weak_sections: p.weak_sections }}
            submitLabel="Save changes"
            onSaved={() => toast.success("Saved")}
          />
        )}
      </Panel>
      <ThemePanel />
      <Panel className="flex flex-wrap items-center justify-between gap-4">
        <div><p className="font-semibold">Signed in</p><p className="text-sm text-muted-foreground">{user.email}</p></div>
        <Button className="rounded-full" onClick={() => supabase.auth.signOut()}>Sign out</Button>
      </Panel>
      <Panel className="flex flex-wrap items-center justify-between gap-4">
        <div><p className="font-semibold">Download your data</p><p className="text-sm text-muted-foreground">Your profile, answers, bookmarks and plan as a JSON file.</p></div>
        <Button variant="outline" className="rounded-full" disabled={busy !== null} onClick={download}><Download />{busy === "export" ? "Preparing…" : "Download"}</Button>
      </Panel>
      <Panel className="flex flex-wrap items-center justify-between gap-4">
        <div><p className="font-semibold">Delete account</p><p className="text-sm text-muted-foreground">Permanently removes your account and everything in it.</p></div>
        <AlertDialog>
          <AlertDialogTrigger asChild><Button variant="destructive" className="rounded-full" disabled={busy !== null}><Trash2 />{busy === "delete" ? "Deleting…" : "Delete account"}</Button></AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete your account?</AlertDialogTitle>
              <AlertDialogDescription>This permanently deletes your profile, answers, bookmarks and study plan. It can't be undone.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={remove} className="bg-destructive text-white hover:bg-destructive/90">Delete forever</AlertDialogAction>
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
