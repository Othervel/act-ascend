import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

// Packs hold answer keys, so they are imported only inside these server handlers, never in the browser bundle.
async function requireAdmin(context: { supabase: { rpc: (fn: "has_role", args: { _user_id: string; _role: "admin" }) => PromiseLike<{ data: boolean | null }> }; userId: string }) {
  const { data } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
  if (data !== true) throw new Error("Admins only");
}

/** Built-in packs for Admin → Question packs, without their questions. */
export const listPacks = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await requireAdmin(context);
    const { PACKS, packQuestions } = await import("@/content/packs");
    return PACKS.map((p) => ({ id: p.id, title: p.title, subject: p.subject, description: p.description, total: packQuestions(p).length }));
  });

/** Loads or updates one pack. Needs SUPABASE_SERVICE_ROLE_KEY on the server, since students can't read answer keys. */
export const loadPack = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((id: unknown) => z.string().min(1).max(100).parse(id))
  .handler(async ({ data: id, context }) => {
    await requireAdmin(context);
    const { PACKS, packRows } = await import("@/content/packs");
    const pack = PACKS.find((p) => p.id === id);
    if (!pack) throw new Error("Unknown pack");
    const { passages, questions } = await packRows(pack);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    // Upsert by stable ids: never delete, so attempts that point at these questions survive.
    if (passages.length) { const { error } = await supabaseAdmin.from("passages").upsert(passages); if (error) throw new Error("Couldn't save passages"); }
    const { error } = await supabaseAdmin.from("questions").upsert(questions);
    if (error) throw new Error("Couldn't save questions");
    return { ok: true };
  });
