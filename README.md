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

`0017_server_grading_and_limits.sql` (run `supabase/games-update.sql` first) moves grading into the
database: students can't read answer keys, and answers are saved only through `submit_answers`, which grades them
and hands the key back (tests get keys only once the set is over, from `question_keys`). The app's save queue
(`src/lib/save-queue.ts`) sends its answers there, with its own ids, so a resend still saves once. Mistake tags go
through `tag_mistake`, and profile fields have limits. Run it in the same release as the app code that calls
`submit_answers`; older app builds can't save answers once it is applied. A column added to `questions` later
needs its own `grant select (column) on public.questions to authenticated`, or students' question loads fail.

`drizzle/tests/security.sql` checks those rules on a throwaway Postgres (never on Supabase):

```sh
createdb act_test && for f in drizzle/tests/supabase-stub.sql drizzle/migrations/0*.sql drizzle/tests/security.sql; do psql -v ON_ERROR_STOP=1 -q -d act_test -f "$f" || break; done
```

It prints `security checks passed`, or stops at the first rule that broke.

To make someone an admin:

```sql
insert into public.user_roles (user_id, role) values ('<user uuid>', 'admin');
```

"Use my study guide" on the Roadmap is being tested and shows only to accounts switched on for it. In the SQL editor, with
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

Under Authentication → Sign In / Providers → Email, turn on **Confirm email**, and under
Authentication → Password security set a minimum length of 8 and turn on leaked-password
protection. Without them anyone can sign up with a made-up email and a weak password. The
sign-up form already asks for 8 characters and shows "check your email" when confirmation is on.

Email links need two addresses in that same list: `/auth` for confirming an account and
`/reset-password` for a new password.

## Deploy

The Worker needs `SUPABASE_SERVICE_ROLE_KEY` as a secret (`npx wrangler secret put
SUPABASE_SERVICE_ROLE_KEY`): Delete account and Admin → Question packs use it. Packs hold answer
keys, so they load through a server function and never ship to the browser.

`bun run build` produces a Cloudflare Worker in `.output/`. Deploy it with
`npx wrangler deploy --config .output/server/wrangler.json` (needs a Cloudflare
account and `CLOUDFLARE_API_TOKEN`).

## Email reminders

Off until all three are in place: migration `0010`, a `RESEND_API_KEY` secret and a `SUPABASE_SERVICE_ROLE_KEY` secret on the
Cloudflare Worker (never in the repo). `src/lib/reminders-task.ts` then runs once a day on the cron in `vite.config.ts` and sends
from `reminders@myactascend.com`, so that domain must be verified in Resend.
