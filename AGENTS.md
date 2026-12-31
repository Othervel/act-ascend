## Stack and ownership

TanStack Start (React 19, Vite 8, Tailwind v4, shadcn/ui) on Supabase (database and
auth), deployed to Cloudflare Workers. The project is self-hosted; nothing here
depends on Lovable any more.

- **Database.** The schema lives in `drizzle/migrations/` as plain SQL. Change it by
  adding a new numbered migration, never by editing an applied one, then apply it to
  Supabase and regenerate `src/integrations/supabase/types.ts` with
  `supabase gen types typescript --project-id <id>`.
- **Secrets.** Only the Supabase URL and publishable key go in `.env`; they are public
  by design. Never commit a service-role key, a database URL or an API token.
- **Server functions** that need the signed-in user use `requireSupabaseAuth`; keep
  `attachSupabaseAuth` registered in `src/start.ts`.

- Keep the welcome tour in a landing-only component using Radix Dialog primitives for focus trapping; do not alter shared dialogs for tour-specific presentation.
- The welcome tour opens only when a visitor asks for it (hero and footer buttons), never on load: it hid the landing page from first-time visitors.
- Use abstract practice-card artwork without sample questions in the intro, so illustrative animation never creates a placeholder ACT question.
- Use Motion for welcome springs and counters, CSS view transitions for navigation, and GSAP only for the landing page's scroll motion (`src/lib/landing-scroll.ts`, loaded on its own so no other page pays for it); respect reduced-motion preferences to avoid unnecessary movement.
- Persist welcome goal drafts and mute only after hydration or user events, with storage fallbacks; carry drafts into existing profile onboarding and clear them after saving.
- Synthesize tour audio in a gesture-unlocked AudioContext with a remembered mute setting; no automatic sound before user interaction.
- Keep study-tool formulas as data in src/config/formulas.ts keyed by the topic names in TOPICS, so the tools page and practice topics never drift apart.
