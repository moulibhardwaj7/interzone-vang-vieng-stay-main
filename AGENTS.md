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

## Project rules
- UI text lives in src/lib/i18n.tsx (EN/LO/TH dictionaries); never hard-code visible copy in components. Why: the site must switch fully between three languages.
- Room data and the price/deposit/pickup formulas live in src/lib/rooms.ts, covered by src/test/rooms.test.ts. Why: one source of truth for prices.
- Contact links (WhatsApp, phone, Facebook, Maps, GPS) live in src/lib/contact.ts. Why: placeholders swapped in one place.
- Booking and enquiry CTAs use safe new-tab WhatsApp links with translated greetings or request details; the date/guest calculator remains available through Check Availability. Why: direct enquiries must reach the resort without removing the quote tool.
- Facebook buttons open the supplied page URL without claiming Messenger delivery; the contact form has no stored backend yet. Why: social links must not imply unimplemented delivery.
- Tour packages and schedules live in src/lib/tours.ts; shared transfer tariffs and the pickup formula remain in src/lib/rooms.ts. Why: one tested source of truth for each price.
- TransferRates is reused on Tours and Location pages. Why: both show identical local and airport tariffs.
- RestaurantInfo is shared by Home, Contact and Footer; restaurant times and order contact data live in src/lib/contact.ts with tests. Why: dining information stays consistent across languages and pages.
