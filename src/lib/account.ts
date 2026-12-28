import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { supabase } from "@/integrations/supabase/client";
import { allRows } from "@/lib/queries";

const USER_TABLES = ["attempts", "sessions", "bookmarks", "roadmap_tasks", "question_reports", "visit_hours", "feedback"] as const;
/** What each table is read in order by, so a long history comes back complete, page by page. */
const ORDER = { attempts: "id", sessions: "id", bookmarks: "question_id", roadmap_tasks: "id", question_reports: "id", visit_hours: "hour", feedback: "id" } as const;

/** Deletes the signed-in user's rows and auth account. Needs SUPABASE_SERVICE_ROLE_KEY on the server. */
export const deleteAccount = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    // One database step, so a failure partway leaves the whole account in place.
    const all = await supabaseAdmin.rpc("delete_account", { uid: context.userId });
    if (!all.error) return { ok: true };
    if (all.error.code !== "PGRST202") throw new Error("Couldn't delete the account");
    // Migration 0012 isn't applied yet, so nothing links these tables to the account. Trying again picks up where this stopped.
    for (const table of USER_TABLES) {
      const { error } = await supabaseAdmin.from(table).delete().eq("user_id", context.userId);
      if (error) throw new Error(`Couldn't delete ${table}`);
    }
    // Cascades to profiles and user_roles.
    const { error } = await supabaseAdmin.auth.admin.deleteUser(context.userId);
    if (error) throw new Error("Couldn't delete the account");
    return { ok: true };
  });

/** Deleting the account removes these on its own (they do have a foreign key), so they're only listed for the download. */
const LINKED_TABLES = { question_notes: "question_id", score_guesses: "test_date", email_reminders: "user_id", talk_members: "user_id", talk_posts: "id", talk_helped: "post_id", talk_reports: "post_id" } as const;

/** Everything stored about the signed-in user, for the Settings download. RLS limits each read to their own rows. */
export async function exportMyData(userId: string) {
  const [profile, ...rows] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", userId).maybeSingle(),
    ...USER_TABLES.map((t) => allRows<unknown>((from, to) => supabase.from(t).select("*").eq("user_id", userId).order(ORDER[t]).range(from, to))),
  ]);
  if (profile.error) throw profile.error;
  const linked = await Promise.all((Object.keys(LINKED_TABLES) as (keyof typeof LINKED_TABLES)[]).map(async (t) => {
    try {
      return [t, await allRows<unknown>((from, to) => supabase.from(t).select("*").eq("user_id", userId).order(LINKED_TABLES[t]).range(from, to))] as const;
    } catch (e) {
      if ((e as { code?: string }).code === "PGRST205") return [t, []] as const; // Its migration (0009, 0010 or 0015) isn't applied yet.
      throw e;
    }
  }));
  return { exported_at: new Date().toISOString(), profile: profile.data, ...Object.fromEntries(USER_TABLES.map((t, i) => [t, rows[i] ?? []])), ...Object.fromEntries(linked) };
}

/** Whether the server can send email yet. Settings hides the reminder switch until it can. */
export const remindersReady = createServerFn({ method: "GET" }).handler(async () => Boolean(process.env["RESEND_API_KEY"] && process.env["SUPABASE_SERVICE_ROLE_KEY"]));
