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

- Colours, fonts and motion are tokens/classes in `src/styles.css`; every section is dark (alternate `bg-background` and `bg-emerald-ink`), no light sections. Why: owner rejected the white sections.
- Fonts are self-hosted `@font-face` files uploaded as assets (`src/assets/fonts`); no remote font or script hosts. Why: privacy (LGPD) and a strict Content-Security-Policy.
- Security headers come from `src/lib/security-headers.ts`, applied in `src/server.ts`; the strict CSP and frame lock apply only on public hosts, never on Lovable previews. Why: the editor embeds previews in an iframe.
- The quote form has no backend: `src/lib/quote.ts` validates and builds a WhatsApp message client-side. Why: no personal data is stored.
- Business constants (WhatsApp number, service list) live in `src/lib/site.ts`. Why: single source for every CTA.
