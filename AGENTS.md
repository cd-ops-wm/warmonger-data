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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Scenario option IDs, labels and selection rules live only in `src/lib/scenario.ts`; pages read from it. Why: the IDs are the stored URL values and must stay identical everywhere.
- No backend, sign-in, database or paid service. Why: the user wants a free, static tool.
- Battle data lives as JSON files in `src/data/battles/`, loaded and validated only through `src/lib/battles.ts`; its allowed tags derive from `src/lib/scenario.ts`. Why: one loader, one set of tags.
- The site name, tagline, page-title format (`pageTitle`) and external links (repo, issue form, support) live only in `src/config.ts`; pages import them and hide a link whose URL is empty. Why: one place to rename the site or set links.
