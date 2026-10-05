# AGENTS.md — Kaffeehaus Meuschau

## Scope

These instructions apply to the complete repository. The public site is German (`de-DE`); internal reports and documentation may be Russian.

## Current phase

Build a presentation-ready demo for Kaffeehaus Meuschau. The demo uses local typed content and client-supplied photographs. It must not connect to a database, CRM, e-mail delivery, analytics account or production infrastructure.

Do not deploy, publish, push, configure DNS, connect Neon, enable analytics or send real inquiries without a separate explicit user request.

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
- Unconfirmed content is omitted or visibly marked `Demo / noch abzustimmen`; it must not enter structured data.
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
- Forms must clearly say that demo data is not sent or stored.

## Documentation and quality

After a completed stage, update `docs/PROGRESS.md`, non-trivial decisions, open questions and content provenance. Before handing over a completed implementation run formatting, `git diff --check`, typecheck, ESLint, unit/component tests, Playwright desktop/mobile, production build, metadata/robots/sitemap checks, axe and representative visual review.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
