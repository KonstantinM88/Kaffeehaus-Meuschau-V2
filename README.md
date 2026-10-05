# Kaffeehaus Meuschau — presentation demo

Independent German Next.js demo for a planned seminar and event location in Merseburg-Meuschau. The current phase uses local typed content and client-approved photographs without a database, CMS, CRM or real inquiry delivery.

## Local development

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

Copy `.env.example` to `.env.local` when a different local or preview URL is required. Before any future deployment, set `NEXT_PUBLIC_SITE_URL` to the exact public HTTPS origin so canonical links and JSON-LD never point to localhost.

## Verification

```bash
npm run format:check
npm run typecheck
npm run lint
npm test
npm run build
npm run test:e2e
```

For a reproducible Lighthouse audit, start the production build on port `3100` and run under Node.js 24 LTS:

```bash
npm run audit:lighthouse
```

The JSON report is written to the ignored path `artifacts/lighthouse-home.json`. Presentation screenshots are stored separately in `artifacts/previews`, so Playwright can clean `test-results` without removing them.

The demo is deliberately `noindex`. Submitted form data is validated in memory and discarded; it is never delivered or stored.
