# Kaffeehaus Meuschau — presentation demo

Independent German Next.js demo for a planned seminar and event location in Merseburg-Meuschau. Payload manages editorial pages and news in the dedicated Neon database. Other site content and the client-approved visuals live in the project.

## Local development

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

Keep the environment settings in `.env` or `.env.local`. Next.js gives `.env.local` priority when both define a variable. Set `NEXT_PUBLIC_SITE_URL` to the origin you use to access the site. Payload uses it for admin requests, and Next.js uses it for canonical links and JSON-LD.

## Payload and the hosted demo

Copy the connection strings from **Connect** in the Neon dashboard into the ignored environment file. Use the same dedicated demo database and role for both URLs. Copy the full URLs with their TLS parameters.

| Variable              | Value                                                                                                |
| --------------------- | ---------------------------------------------------------------------------------------------------- |
| `DATABASE_URL`        | Neon connection string with **Connection pooling** enabled. Payload uses it at runtime.              |
| `DATABASE_URL_DIRECT` | Neon connection string with **Connection pooling** disabled. Use it when applying schema migrations. |
| `PAYLOAD_SECRET`      | Stable, randomly generated secret. Use a separate value for each environment.                        |

For Hostinger, set `NEXT_PUBLIC_SITE_URL=https://saaleweb-demo.de` at build time. Add the pooled `DATABASE_URL` and a deployment-specific `PAYLOAD_SECRET` through the application's environment settings. Supply `DATABASE_URL_DIRECT` in the environment where migrations run. Set `INQUIRY_DELIVERY_MODE=preview` for the demo.

Select `npm run build` as the build command in Hostinger. The script runs Next.js with Webpack because the Hostinger build server could only load the SWC WebAssembly bindings.

To generate a secret, run `node -p "require('node:crypto').randomBytes(32).toString('hex')"` in a private terminal and copy the result directly to the intended environment.

Run the schema migration and import the existing editorial pages, `/speisekarte`, and the first news article. The import skips documents that already exist in Payload, including drafts.

```bash
npm run cms:migrate
npm run cms:seed
```

Start the local server with the matching origin. In PowerShell, set a session override to keep the hosted origin in `.env`.

```powershell
$env:NEXT_PUBLIC_SITE_URL = "http://localhost:3100"
npm run dev -- --port 3100
```

Open `http://localhost:3100/admin`. Create the first admin account locally before exposing a deployment against a new database. Open **Seiten** to edit the existing seminar page or create a page with a new URL path. Published pages use the existing site template and appear at that path. The image fields select from the six bundled venue visualizations.

The admin interface starts in **Deutsch**. To switch to **Русский**, open the account page and choose it under **Sprache**. The browser remembers the choice, and the visual editor uses the same interface language while previewing the German site content.

## Visual editor and uploads

After signing in to Payload, open a page under **Seiten** and select **Seite bearbeiten** next to **Entwurf speichern**. The same action is available on published editorial pages such as `/seminare-tagungen`. Select the title area or an editorial section on the preview to edit its fields. Select an existing visualization or enter suitable alternative text and upload a new JPEG, PNG or WebP of up to 8 MB and 24 megapixels. The browser uses the generated WebP sizes. Save as a draft or publish when ready. Files used exclusively by drafts are restricted to signed-in editors.

Select **Eckdaten bearbeiten** or click a fact in the title area to edit entries such as capacity, format and availability. Each entry has a label (`Bezeichnung`) and a value (`Wert`).

Select **Aufzählung bearbeiten** in an editorial section or click its checklist to change, add or remove items.
Select **Kontaktbereich bearbeiten** or click the closing contact section to edit its heading and text. Empty fields use the default contact copy.
Use **Zurück zu Payload** in the toolbar to open the current page in the admin panel.

Open `/redaktion/speisekarte` to edit the menu. Click a dish to change its name, description, price or image. Use **Kategorien und Gerichte bearbeiten** to add and remove categories and dishes. The header, menu introduction, catering section and contact section are editable on the page. Use **Entwurf speichern** to keep changes private, then **Veröffentlichen** to update the public menu.

For a list-and-form workflow, open **Menüverwaltung** (`/admin/menu`) in Payload. Filter the dishes by category, open a dish or category, and save its form as a draft. You can preview a selected photo before saving or choose an existing example with its video. Both editors use the same draft. **Veröffentlichen** publishes the saved menu document.

Open **Nachrichten** (`/admin/collections/news`) to create or edit an article. **Markdown-Vorschau** below the body shows the formatted text as you edit. In **Titelbild**, the cover preview follows the image you select from the project or the media library, including newly uploaded images. Open **Seitenvorschau** to review the article with the site layout before saving or publishing. The same previews are available when creating an article.

On a saved article, **Seite bearbeiten** opens the visual editor. Select the heading area, cover, or body to edit it in the side panel and see the result on the page. Use **Entwurf speichern** to keep changes private, or **Veröffentlichen** to update the public article. **Zurück zu Payload** returns to the article form.

For deployment, create a writable directory outside Hostinger's build and public directories, for example `/home/ACCOUNT/domains/saaleweb-demo.de/kaffeehaus-media`. Set `PAYLOAD_MEDIA_DIR` to the actual absolute path in Hostinger's environment settings. The application serves files through `/api/media/file/`. Back up this directory alongside Neon. Locally, uploads default to the ignored `.payload-media` directory. Transfer any local uploads you intend to use on the hosted site to the configured Hostinger directory before publishing them there.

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
