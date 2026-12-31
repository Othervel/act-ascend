# ACT Ascend

Free ACT prep: a diagnostic, a personal study roadmap, and practice for every section.

Built with TanStack Start, React, Tailwind CSS and shadcn/ui, on Supabase (database and
auth) and Cloudflare Workers (hosting).

## Run it locally

Needs [Bun](https://bun.sh).

```sh
bun install
bun run dev      # http://localhost:8080
bun run test
bun run build    # output in .output/
```

## Configuration

`.env` holds the public Supabase settings, read at build time:

```
VITE_SUPABASE_URL=https://<project-ref>.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
VITE_SUPABASE_PROJECT_ID=<project-ref>
SUPABASE_URL=<same as VITE_SUPABASE_URL>
SUPABASE_PUBLISHABLE_KEY=<same key>
SUPABASE_PROJECT_ID=<project-ref>
```

## Database

The schema is the numbered SQL files in `drizzle/migrations/`. To set up a new Supabase
project, paste each one into the Supabase SQL editor in order and run it once.
`0000_act_core_schema.sql` creates the tables, row-level security policies, the `has_role`
function and the trigger that creates a profile for each new user. `0001_feedback.sql`
adds the `feedback` table behind the Feedback button; read entries in the Supabase
table editor.

Practice questions are data, not schema. `supabase/seeds/math-set-1.sql` adds 25 original math
questions: paste it into the SQL editor and run it once (running it again adds nothing). It is
generated from `supabase/seeds/math-set-1.mjs`, which checks every answer; edit that file and run
`node supabase/seeds/math-set-1.mjs` to regenerate.

To make someone an admin:

```sql
insert into public.user_roles (user_id, role) values ('<user uuid>', 'admin');
```

"Use my study guide" on the Roadmap and the math whiteboard are being tested and show only to accounts switched on for them. In the SQL editor, with
the tester's email (they then sign out and back in):

```sql
update auth.users set raw_app_meta_data = coalesce(raw_app_meta_data, '{}') || '{"study_guide": true}' where email = '<tester email>';
```

`supabase/games-update.sql` is migrations 0012 to 0016 in one file for the SQL Editor. It skips whatever has already been run.

The games at `/play` need no account and work without the database; it only adds the counts. Their questions and words are in
`src/content/` (`climb.ts`, `baits.ts`, `act-types.ts`, `confessions.ts`), the pencil is drawn in `src/lib/pencil.ts`, and
`bun scripts/game-images.ts` redraws the link previews in `public/og/` after either changes. Admin shows what gets shared.

Database rules (who can read what, ACT Talk's filter, the limits) are tested with `sh supabase/tests/run.sh`, which needs
Postgres installed and never touches the real database.

### Sign-in

Email and password work as soon as the project exists. For "Continue with Google",
enable the Google provider under Supabase → Authentication → Sign In / Providers, and
add your site's `/auth` URL (for example `https://example.com/auth`) under
Authentication → URL Configuration → Redirect URLs.

Email links need two addresses in that same list: `/auth` for confirming an account and
`/reset-password` for a new password.

## Deploy

`bun run build` produces a Cloudflare Worker in `.output/`. Deploy it with
`npx wrangler deploy --config .output/server/wrangler.json` (needs a Cloudflare
account and `CLOUDFLARE_API_TOKEN`).

## Email reminders

Off until all three are in place: migration `0010`, a `RESEND_API_KEY` secret and a `SUPABASE_SERVICE_ROLE_KEY` secret on the
Cloudflare Worker (never in the repo). `src/lib/reminders-task.ts` then runs once a day on the cron in `vite.config.ts` and sends
from `reminders@myactascend.com`, so that domain must be verified in Resend.
