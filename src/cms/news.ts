import type { CollectionConfig, PayloadRequest } from "payload";
import { openingBanner } from "../content/launch-news";
import { adminLabel, adminTranslator } from "./admin-copy";
import { checkEditorVersion } from "./check-editor-version";

export const News: CollectionConfig = {
  slug: "news",
  labels: { singular: adminLabel("Nachricht"), plural: adminLabel("Nachrichten") },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "publishedAt", "_status", "updatedAt"],
    listSearchableFields: ["title", "slug"],
    components: { edit: { PreviewButton: "/cms/open-visual-editor#OpenVisualEditor" } },
    preview: (doc) => {
      const id = String(doc.id ?? "");
      return /^[1-9]\d*$/.test(id) ? `/redaktion/news/${id}` : null;
    },
  },
  access: {
    create: ({ req }) => Boolean(req.user),
    read: ({ req }) => Boolean(req.user) || { _status: { equals: "published" } },
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  versions: { drafts: true, maxPerDoc: 15 },
  hooks: { beforeOperation: [checkEditorVersion("news")] },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: adminLabel("Artikel"),
          fields: [
            {
              name: "title",
              label: adminLabel("Überschrift"),
              type: "text",
              maxLength: 160,
              required: true,
            },
            {
              name: "slug",
              label: adminLabel("URL-Pfad"),
              type: "text",
              unique: true,
              maxLength: 100,
              required: true,
              access: { update: ({ doc }) => doc?._status !== "published" },
              validate: (value: unknown, { req }: { req?: PayloadRequest }) =>
                typeof value === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)
                  ? true
                  : adminTranslator(req?.i18n?.language)(
                      "Kleinbuchstaben, Zahlen und einzelne Bindestriche verwenden."
                    ),
            },
            {
              name: "publishedAt",
              label: adminLabel("Veröffentlichungsdatum"),
              type: "date",
              required: true,
              defaultValue: () => new Date().toISOString(),
              admin: { date: { pickerAppearance: "dayOnly" } },
            },
            {
              name: "intro",
              label: adminLabel("Kurztext"),
              type: "textarea",
              maxLength: 420,
              required: true,
            },
            {
              name: "body",
              label: adminLabel("Artikeltext (Markdown)"),
              type: "textarea",
              maxLength: 50000,
              required: true,
              admin: {
                rows: 16,
                description: adminLabel("Markdown: ## Überschrift, **fett**, - Liste."),
              },
            },
            {
              name: "bodyPreview",
              type: "ui",
              admin: {
                components: { Field: "/features/news/admin-news-previews#MarkdownPreview" },
              },
            },
          ],
        },
        {
          label: adminLabel("Titelbild"),
          fields: [
            {
              name: "coverMedia",
              label: adminLabel("Hochgeladenes Titelbild"),
              type: "upload",
              relationTo: "media",
            },
            {
              name: "coverAsset",
              label: adminLabel("Titelbild aus dem Projekt"),
              type: "select",
              options: [{ label: openingBanner.label, value: openingBanner.value }],
            },
            {
              name: "coverVisualization",
              label: adminLabel("Als Visualisierung kennzeichnen"),
              type: "checkbox",
              defaultValue: false,
            },
            {
              name: "coverPreview",
              type: "ui",
              admin: {
                components: { Field: "/features/news/admin-news-previews#CoverPreview" },
              },
            },
          ],
        },
        {
          label: "SEO",
          fields: [
            { name: "seoTitle", label: adminLabel("SEO-Titel"), type: "text", maxLength: 70 },
            {
              name: "seoDescription",
              label: adminLabel("Suchmaschinenbeschreibung"),
              type: "textarea",
              maxLength: 170,
            },
          ],
        },
        {
          label: adminLabel("Seitenvorschau"),
          fields: [
            {
              name: "pagePreview",
              type: "ui",
              admin: {
                components: { Field: "/features/news/admin-news-previews#PagePreview" },
              },
            },
          ],
        },
      ],
    },
  ],
};
