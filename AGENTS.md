# AGENTS.md — Kaffeehaus Meuschau

## Scope

These instructions apply to the complete repository. The public site is German (`de-DE`); internal reports and documentation may be Russian.

## Current phase

Build a presentation-ready demo for Kaffeehaus Meuschau using client-supplied photographs and typed content. The user authorized Payload and the dedicated Neon demo database on 07.12.2026 for editorial pages and admin accounts. Keep other demo content local. The inquiry API includes an explicitly authorized SMTP adapter, but local/demo configuration must remain in non-sending `preview` mode until the user supplies real mailbox credentials and requests activation.

Deployments, Git pushes, DNS changes, additional infrastructure, analytics and real inquiry delivery require separate explicit user requests. Keep database credentials, admin credentials and secrets out of Git.

## Required reading before implementation

1. `AGENTS.md`
2. `MASTER_PROMPT_KAFFEEHAUS_DEMO_RU.md`
3. `docs/DECISIONS.md`
4. `docs/OPEN_QUESTIONS.md`
5. `docs/CONTENT_SOURCE_REGISTER.md`
6. `docs/STACK_BASELINE.md`
7. `docs/PROGRESS.md`

Then inspect Git status and any more deeply nested `AGENTS.md`.

## Product rules

- Position the venue primarily for seminars, training, workshops and events; the weekend café is secondary.
- Do not invent prices, packages, opening hours, parking spaces, accessibility details, catering rules, equipment, reservations, testimonials, staff, certifications or historical facts.
- Capacity is currently confirmed only as `60 bis 75 Personen zuzüglich Hofbereich`; do not silently turn it into seated/standing capacity.
- Public contact is e-mail only: `info@kaffeehaus-meuschau.de`. Do not add a phone or WhatsApp CTA.
- Treat spring 2027 as a planned opening period, not a guaranteed date.
- The concept artwork is a moodboard, not a photograph of the real venue. Never present its depicted building as factual.
- AI imagery must not be represented as the actual building, rooms, food, guests or events.
- Waldschlösschen may be used only as a UX/code reference for menu behavior. Do not copy its dishes, prices, images, brand copy or database assumptions.
- Unconfirmed content is omitted or described in neutral customer-facing language as subject to individual coordination. Internal labels such as `Demo` or `noch abzustimmen` must not appear in the public product voice, and unconfirmed facts must not enter structured data.
- Do not promise rankings in Google or visibility in AI systems.

## Engineering rules

- Follow the pinned stable versions in `docs/STACK_BASELINE.md`.
- Server Components by default; Client Components only for actual interaction.
- TypeScript strict, semantic HTML, mobile first and WCAG 2.2 AA.
- No secrets in Git. Keep `.env.example` free of real values.
- Public UI accesses content through typed repository/service interfaces, not directly through storage files.
- Keep boundaries: `app` composes routes; `features` owns business capabilities; `components` owns neutral UI/layout; `content` owns demo data; `lib` owns shared infrastructure.
- Prefer CSS and browser APIs over new UI or animation dependencies.
- Demo indexing stays disabled until a separate production-readiness decision.
- Payload manages editorial pages through the typed repository. Public routes read published documents only. Apply schema migrations to the dedicated Neon database with its direct URL. The authenticated visual editor updates the existing page template and uses Payload drafts. Image uploads are converted to WebP and stored in the dedicated Hostinger directory configured by `PAYLOAD_MEDIA_DIR`. Keep visualization disclosures visible. Use the existing database for relationships and access checks. The demo uses local disk storage.
- The inquiry flow validates data through the local API and delegates delivery to `src/lib/inquiry-delivery.ts`. `preview` validates without sending; `smtp` sends through the configured mailbox. The UI may claim successful transmission only after SMTP accepts the message. The application does not persist inquiries in a database.

## Implemented presentation state — 2026-10-06

- The public UI presents Kaffeehaus Meuschau as a seminar and event location with events available from spring 2027. It no longer calls the public experience a demo, presentation mode or draft; the repository and internal documentation still treat it as a non-production presentation demo.
- The homepage includes the three-step planning path `Eckdaten senden → Rahmen abstimmen → Räume kennenlernen` and a four-item FAQ preview. Only FAQ entries with status `confirmed` may appear in that preview.
- Public copy was aligned across the homepage, editorial routes, Wochenendcafé, FAQ, inquiry page, footer, manifest, legal placeholders and not-found page. Unknown prices, hours, equipment, catering rules, accessibility and parking details remain unconfirmed and are phrased as individual coordination rather than established facts.
- The inquiry form collects occasion, optional preferred date, duration, guest count, technology needs, catering preference, courtyard preference, name, e-mail, message and consent. Shared option lists live in `src/content/inquiry.ts`; the Zod schema must reject values outside those lists.
- `POST /api/inquiries` performs same-origin, payload-size, rate-limit, honeypot and schema checks before invoking the delivery adapter. Demo configuration uses `preview`, so no message leaves the application until real credentials are supplied and `INQUIRY_DELIVERY_MODE=smtp` is set.
- Responsive styles cover the planning steps, FAQ preview and expanded inquiry form. End-to-end coverage checks these homepage blocks, transparent menu wording, the qualified inquiry-to-mailto flow, noindex behavior and representative axe scans on desktop and mobile.
- Content provenance for the product-ready public voice is recorded as `S-06` in `docs/CONTENT_SOURCE_REGISTER.md`; decisions D-010 through D-012 document the homepage conversion path, public voice and mailto inquiry boundary.
- Demo indexing remains disabled. Removing public demo wording does not authorize deployment, production publication, analytics, DNS, a database, a CRM or activation of real SMTP delivery.

## Enhanced venue imagery — 2026-10-08

- Six user-supplied enhanced images replace the original JPEG files in the public UI as WebP assets at 1448×1086. Their provenance and exact hashes are recorded in `content/assets-manifest.json` under `user-enhanced-visualization-2026-10-07`.
- The enhanced images materially alter lighting, finish, furnishing and some architectural details. Every public rendering must therefore retain the visible label `Visualisierung`, and metadata/alt copy must not describe them as the factual current state.
- Venue imagery continues to use `next/image` with truthful `sizes` values so Next.js supplies responsive candidates. Any new venue-image surface must include the visualization disclosure and be checked on desktop and mobile.
- Do not restore references to the replaced `.jpg` files. Temporary source uploads may be deleted only after all six WebP files decode correctly, every reference resolves, responsive output is verified and the production build passes.

## Provisional café menu — 2026-10-08

- `/speisekarte` is a dedicated light editorial menu route. It reads the published Payload page from the demo database through the editorial repository. The typed local menu supplies the initial import and serves as fallback when no published menu is available. The homepage preview reads the existing typed local selection.
- The homepage contains a compact three-item menu preview before the planning section. It must keep the venue-first hierarchy, link to `/speisekarte` and retain the same provisional/media disclosures as the full menu.
- Six provisional dishes, their reference prices and 18 WebP/WebM assets were copied from the user-owned `D:\projects\neue-liebe-v2\neue-liebe-v2` project by explicit user request. Exact provenance and hashes are recorded in `content/assets-manifest.json`.
- The public page must retain `Vorläufige Auswahl` for the selection and `Beispielabbildung` on food images. These dishes, prices and visuals are not confirmed Kaffeehaus production facts and must not enter menu/product structured data before client approval.
- Videos remain muted, inline and opt-in on both menu surfaces. They must not preload or autoplay before an explicit visitor action, and only one menu video may be active within each surface at a time.

## Phase-one digital event planner — 2026-10-08

- The homepage contains a three-step event planner for occasion/date, duration/guest count and catering/courtyard/technology wishes. It qualifies an inquiry; it is not a booking or availability calendar.
- Shared option lists and the typed planning model live in `src/content/inquiry.ts`. Both URL creation and URL parsing must use the allowlisted values so the planner and inquiry form cannot drift silently.
- `Anfrage übernehmen` transfers the selection to `/anfrage` through URL search parameters and the `#anfrageformular` anchor. The inquiry form initializes its controlled fields from those parameters and shows the same live planning summary.
- Planner data is not sent, stored or reserved by this handoff. Public copy must continue to explain that the desired date and all conditions are reviewed and confirmed personally.
- Real availability, a six-month reserved-date view, persistent drafts, CRM/database integration and automatic booking remain phase two and require confirmed operating rules.
- The responsive contract keeps the summary beside the form above 1180 px, stacks it below at 1180 px and below, and changes the fields to one column at 760 px and below. The `#eventplaner` anchor must clear the sticky header, and the viewport matrix 320/390/768/1024/1180/1181/1366/1920 must remain free of page-level horizontal overflow.

## Documentation and quality

After a completed stage, update `docs/PROGRESS.md`, non-trivial decisions, open questions and content provenance. Before handing over a completed implementation run formatting, `git diff --check`, typecheck, ESLint, unit/component tests, Playwright desktop/mobile, production build, metadata/robots/sitemap checks, axe and representative visual review.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
