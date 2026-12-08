import type { GroupField } from "payload";
import { cafeMenu, menuPageSlug } from "../content/cafe-menu";
import { adminLabel } from "./admin-copy";

export const menuFields: GroupField = {
  name: "menu",
  label: adminLabel("Speisekarte"),
  type: "group",
  admin: { condition: (data) => data.slug === menuPageSlug },
  fields: [
    { name: "accent", label: adminLabel("Titelzusatz"), type: "text" },
    { name: "heroCaption", label: adminLabel("Bildunterschrift"), type: "text" },
    { name: "heroNote", label: adminLabel("Hinweis unter dem Seitentitel"), type: "textarea" },
    { name: "introEyebrow", label: adminLabel("Speisekarte: Überzeile"), type: "text" },
    { name: "introTitle", label: adminLabel("Speisekarte: Überschrift"), type: "text" },
    { name: "introText", label: adminLabel("Speisekarte: Einleitung"), type: "textarea" },
    { name: "priceNote", label: adminLabel("Hinweis zu Gerichten und Preisen"), type: "textarea" },
    {
      name: "categories",
      label: adminLabel("Kategorien"),
      type: "array",
      fields: [
        { name: "label", label: adminLabel("Name der Kategorie"), type: "text", required: true },
        { name: "description", label: adminLabel("Beschreibung"), type: "textarea" },
        {
          name: "dishes",
          label: adminLabel("Gerichte"),
          type: "array",
          fields: [
            { name: "name", label: adminLabel("Name des Gerichts"), type: "text", required: true },
            { name: "description", label: adminLabel("Beschreibung"), type: "textarea" },
            { name: "price", label: adminLabel("Preis (zum Beispiel 12,50 €)"), type: "text" },
            { name: "tag", label: adminLabel("Kurzbezeichnung"), type: "text" },
            {
              name: "example",
              label: adminLabel("Vorhandenes Beispielbild und Kurzvideo"),
              type: "select",
              options: cafeMenu.items.map(({ id, name }) => ({ label: name, value: id })),
            },
            {
              name: "imageMedia",
              label: adminLabel("Hochgeladenes Bild"),
              type: "upload",
              relationTo: "media",
            },
          ],
        },
      ],
    },
    { name: "buffetEyebrow", label: adminLabel("Verpflegung: Überzeile"), type: "text" },
    { name: "buffetTitle", label: adminLabel("Verpflegung: Überschrift"), type: "text" },
    { name: "buffetText", label: adminLabel("Verpflegung: Einleitung"), type: "textarea" },
    {
      name: "buffetFormats",
      label: adminLabel("Verpflegungsangebote"),
      type: "array",
      fields: [
        { name: "title", label: adminLabel("Überschrift"), type: "text", required: true },
        { name: "text", label: adminLabel("Beschreibung"), type: "textarea" },
      ],
    },
  ],
};
