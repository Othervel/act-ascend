<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Keep the welcome tour in a landing-only component using Radix Dialog primitives for focus trapping; do not alter shared dialogs for tour-specific presentation.
- Check intro storage only after hydration through the visit tracker, with session and in-memory fallbacks, to avoid SSR access and repeat first-visit prompts.
- Use abstract practice-card artwork without sample questions in the intro, so illustrative animation never creates a placeholder ACT question.
- Use Motion for welcome springs and counters, and CSS view transitions for navigation; respect reduced-motion preferences to avoid unnecessary movement.
- Persist welcome goal drafts and mute only after hydration or user events, with storage fallbacks; carry drafts into existing profile onboarding and clear them after saving.
- Synthesize tour audio in a gesture-unlocked AudioContext with a remembered mute setting; no automatic sound before user interaction.
- Keep study-tool formulas as data in src/config/formulas.ts keyed by the topic names in TOPICS, so the tools page and practice topics never drift apart.
