import type { Access, CollectionConfig, PayloadRequest } from "payload";
import { menuPageSlug } from "../content/cafe-menu";
import { galleryImages } from "../content/gallery";
import { editorialPages } from "../content/pages";
import { adminLabel, adminTranslator } from "./admin-copy";
import { checkEditorVersion } from "./check-editor-version";
import { menuFields } from "./menu-fields";

const signedIn: Access = ({ req }) => Boolean(req.user);
const editorialSlugs = new Set([menuPageSlug, ...editorialPages.map(({ slug }) => slug)]);
const specialPageSlugs = ["wochenendcafe", "galerie", "faq", "impressum", "datenschutz"];
const reservedSlugs = new Set([
  ...specialPageSlugs,
  "admin",
  "anfrage",
  "api",
  "images",
  "icons",
  "menu-media",
  "news",
  "redaktion",
  "uploads",
]);
const imageOptions = galleryImages.map(({ src, caption }) => ({ label: caption, value: src }));

export function isEditorialSlug(value: string) {
  return (
    value.length <= 100 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) && !reservedSlugs.has(value)
  );
}

export const Pages: CollectionConfig = {
  slug: "pages",
  labels: { singular: adminLabel("Seite"), plural: adminLabel("Seiten") },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "_status", "updatedAt"],
    components: { edit: { PreviewButton: "/cms/open-visual-editor#OpenVisualEditor" } },
    preview: (doc) =>
      typeof doc.slug === "string" && isEditorialSlug(doc.slug) ? `/redaktion/${doc.slug}` : null,
  },
  access: {
    create: signedIn,
    read: ({ req }) => Boolean(req.user) || { _status: { equals: "published" } },
    update: signedIn,
    delete: signedIn,
  },
  versions: { drafts: true, maxPerDoc: 15 },
  hooks: { beforeOperation: [checkEditorVersion("pages")] },
  fields: [
    { name: "title", label: adminLabel("Seitentitel"), type: "text", required: true },
    {
      name: "slug",
      label: adminLabel("URL-Pfad"),
      type: "text",
      required: true,
      unique: true,
      maxLength: 100,
      admin: {
        description: adminLabel(
          "Zum Beispiel workshops-in-meuschau. Die Adresse lautet /workshops-in-meuschau."
        ),
      },
      access: { update: ({ doc }) => !editorialSlugs.has(doc?.slug) },
      validate: (value: unknown, { req }: { req?: PayloadRequest }) => {
        const t = adminTranslator(req?.i18n?.language);
        if (typeof value !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) {
          return t("Kleinbuchstaben, Zahlen und einzelne Bindestriche verwenden.");
        }
        return reservedSlugs.has(value) ? t("Diese Adresse ist bereits reserviert.") : true;
      },
    },
    { name: "eyebrow", label: adminLabel("Überzeile"), type: "text", required: true },
    { name: "lead", label: adminLabel("Einleitung"), type: "textarea", required: true },
    {
      name: "description",
      label: adminLabel("Suchmaschinenbeschreibung"),
      type: "textarea",
      required: true,
    },
    {
      name: "heroImage",
      label: adminLabel("Titelbild"),
      type: "select",
      options: imageOptions,
      admin: { condition: (data) => data.slug !== menuPageSlug },
      validate: (
        value: unknown,
        { siblingData, req }: { siblingData?: Record<string, unknown>; req?: PayloadRequest }
      ) => {
        if (siblingData?.slug === menuPageSlug) return true;
        const t = adminTranslator(req?.i18n?.language);
        if (value) {
          return (
            imageOptions.some(({ value: option }) => option === value) || t("Ungültiges Titelbild.")
          );
        }
        return (
          Boolean(siblingData?.heroMedia) ||
          t("Wählen Sie ein Titelbild oder laden Sie eines hoch.")
        );
      },
    },
    {
      name: "heroMedia",
      label: adminLabel("Hochgeladenes Titelbild"),
      type: "upload",
      relationTo: "media",
    },
    {
      name: "heroAlt",
      label: adminLabel("Alternativtext zum Titelbild"),
      type: "text",
      required: true,
    },
    {
      name: "facts",
      label: adminLabel("Eckdaten"),
      type: "array",
      admin: { condition: (data) => data.slug !== menuPageSlug },
      fields: [
        { name: "label", label: adminLabel("Bezeichnung"), type: "text", required: true },
        { name: "value", label: adminLabel("Wert"), type: "text", required: true },
      ],
    },
    {
      name: "sections",
      label: adminLabel("Inhaltsabschnitte"),
      type: "array",
      admin: { condition: (data) => data.slug !== menuPageSlug },
      fields: [
        { name: "eyebrow", label: adminLabel("Überzeile"), type: "text" },
        { name: "title", label: adminLabel("Überschrift"), type: "text", required: true },
        {
          name: "body",
          label: adminLabel("Absätze"),
          type: "array",
          minRows: 1,
          required: true,
          fields: [{ name: "text", label: adminLabel("Absatz"), type: "textarea", required: true }],
        },
        {
          name: "bullets",
          label: adminLabel("Aufzählung"),
          type: "array",
          fields: [{ name: "text", label: adminLabel("Punkt"), type: "text", required: true }],
        },
        {
          name: "image",
          label: adminLabel("Visualisierung"),
          type: "select",
          options: imageOptions,
        },
        {
          name: "imageMedia",
          label: adminLabel("Hochgeladenes Bild"),
          type: "upload",
          relationTo: "media",
        },
        { name: "imageAlt", label: adminLabel("Alternativtext"), type: "text" },
        {
          name: "status",
          label: adminLabel("Stand der Angaben"),
          type: "select",
          options: [
            { label: adminLabel("Bestätigt"), value: "confirmed" },
            { label: adminLabel("Konzept"), value: "concept" },
            { label: adminLabel("Individuell abzustimmen"), value: "draft" },
          ],
        },
      ],
    },
    { name: "ctaTitle", label: adminLabel("Kontaktbereich: Überschrift"), type: "text" },
    { name: "ctaText", label: adminLabel("Kontaktbereich: Text"), type: "textarea" },
    menuFields,
  ],
};
