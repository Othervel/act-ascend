import { defineTask } from "nitro/task";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { reminderEmail } from "@/lib/reminders";

/** Runs once a day (see scheduledTasks in vite.config.ts). Does nothing until RESEND_API_KEY and the service-role key are set. */
export default defineTask({
  meta: { name: "reminders", description: "Emails students who asked for a nudge and haven't practiced today" },
  async run() {
    const key = process.env["RESEND_API_KEY"];
    if (!key || !process.env["SUPABASE_SERVICE_ROLE_KEY"]) return { result: "off" };
    // shortcut: 80 a day keeps room for password resets inside Resend's free 100 a day; raise it with a paid plan (100 is the most per request).
    const { data, error } = await supabaseAdmin.rpc("reminders_claim", { lim: 80 });
    if (error) throw new Error(`reminders_claim: ${error.message}`);
    if (!data?.length) return { result: "nobody due" };
    const res = await fetch("https://api.resend.com/emails/batch", {
      method: "POST",
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json", "x-batch-validation": "permissive" },
      body: JSON.stringify(data.map(reminderEmail)),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
    return { result: `sent ${data.length}` };
  },
});
