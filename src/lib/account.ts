import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { supabase } from "@/integrations/supabase/client";
import { allRows } from "@/lib/queries";

// These tables have no foreign key to auth.users, so deleting the user doesn't cascade to them.
const USER_TABLES = ["attempts", "sessions", "bookmarks", "roadmap_tasks", "question_reports", "visit_hours"] as const;
/** What each table is read in order by, so a long history comes back complete, page by page. */
const ORDER = { attempts: "id", sessions: "id", bookmarks: "question_id", roadmap_tasks: "id", question_reports: "id", visit_hours: "hour" } as const;

/** Deletes the signed-in user's rows and auth account. Needs SUPABASE_SERVICE_ROLE_KEY on the server. */
export const deleteAccount = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    for (const table of USER_TABLES) {
      const { error } = await supabaseAdmin.from(table).delete().eq("user_id", context.userId);
      if (error) throw new Error(`Couldn't delete ${table}`);
    }
    // Cascades to profiles and user_roles.
    const { error } = await supabaseAdmin.auth.admin.deleteUser(context.userId);
    if (error) throw new Error("Couldn't delete the account");
    return { ok: true };
  });

/** Everything stored about the signed-in user, for the Settings download. RLS limits each read to their own rows. */
export async function exportMyData(userId: string) {
  const [profile, ...rows] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", userId).maybeSingle(),
    ...USER_TABLES.map((t) => allRows<unknown>((from, to) => supabase.from(t).select("*").eq("user_id", userId).order(ORDER[t]).range(from, to))),
  ]);
  if (profile.error) throw profile.error;
  return { exported_at: new Date().toISOString(), profile: profile.data, ...Object.fromEntries(USER_TABLES.map((t, i) => [t, rows[i] ?? []])) };
}
