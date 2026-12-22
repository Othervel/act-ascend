import { SITE_URL, APP_NAME } from "@/config/app";

export type Reminder = { email: string; first_name: string; token: string; days_left: number | null };

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** One reminder in the shape Resend's /emails/batch takes. */
export function reminderEmail(r: Reminder) {
  const stop = `${SITE_URL}/stop-emails?t=${r.token}`;
  const go = `${SITE_URL}/practice/session?subject=all&topic=all&difficulty=mixed&count=10&mode=smart`;
  const hi = r.first_name ? `Hi ${r.first_name},` : "Hi,";
  const test = r.days_left === null ? "" : r.days_left === 0 ? " Your test is today. Good luck." : ` ${r.days_left} ${r.days_left === 1 ? "day" : "days"} to your test.`;
  const line = `You haven't practiced yet today.${test}`;
  const why = `You turned on practice reminders at ${APP_NAME}.`;
  return {
    from: `${APP_NAME} <reminders@${new URL(SITE_URL).hostname}>`,
    to: [r.email],
    subject: "Your 10 questions for today",
    text: `${hi}\n\n${line} Today's set has 10 questions picked from what you miss most.\n\nStart it: ${go}\n\n${why} Stop them: ${stop}`,
    html: `<div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;font-size:16px;line-height:1.5;color:#141414;max-width:480px"><p>${escape(hi)}</p><p>${escape(line)} Today's set has 10 questions picked from what you miss most.</p><p style="margin:24px 0"><a href="${escape(go)}" style="background:#eaf27a;color:#141414;font-weight:600;text-decoration:none;padding:14px 24px;border-radius:999px;display:inline-block">Start today's set</a></p><p style="font-size:13px;color:#666">${why} <a href="${escape(stop)}" style="color:#666">Stop them</a></p></div>`,
    // Gives mail apps their own unsubscribe button.
    headers: { "List-Unsubscribe": `<${stop}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
  };
}
