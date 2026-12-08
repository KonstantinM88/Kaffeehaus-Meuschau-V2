import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { APIError, type CollectionConfig } from "payload";
import sharp from "sharp";
import { adminLabel, adminTranslator } from "./admin-copy";

const configuredDirectory = process.env.PAYLOAD_MEDIA_DIR?.trim();
const mediaDirectory = configuredDirectory || path.resolve(".payload-media");
const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
const imageFormat = { format: "webp" as const, options: { quality: 82 } };
const webpFilename = /^[\da-f-]{36}(?:-\d+x\d+)?\.webp$/i;

function relatedID(value: unknown): number | undefined {
  return typeof value === "number" ? value : undefined;
}

export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: adminLabel("Bild"), plural: adminLabel("Bilder") },
  admin: { useAsTitle: "alt" },
  access: {
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
    read: async ({ req }) => {
      if (req.user) return true;
      const pages = req.payload.find({
        collection: "pages",
        draft: false,
        depth: 0,
        limit: 0,
        pagination: false,
        overrideAccess: false,
        req,
        select: {
          heroMedia: true,
          sections: { imageMedia: true },
          menu: { categories: { dishes: { imageMedia: true } } },
        },
        where: {
          _status: { equals: "published" },
          or: [
            { heroMedia: { exists: true } },
            { "sections.imageMedia": { exists: true } },
            { "menu.categories.dishes.imageMedia": { exists: true } },
          ],
        },
      });
      const news = req.payload.find({
        collection: "news",
        draft: false,
        depth: 0,
        pagination: false,
        overrideAccess: false,
        req,
        select: { coverMedia: true },
        where: { _status: { equals: "published" }, coverMedia: { exists: true } },
      });
      const [{ docs: publishedPages }, { docs: publishedNews }] = await Promise.all([pages, news]);
      const ids = new Set<number>();
      for (const doc of publishedPages) {
        const hero = relatedID(doc.heroMedia);
        if (hero !== undefined) ids.add(hero);
        for (const section of doc.sections ?? []) {
          const image = relatedID(section.imageMedia);
          if (image !== undefined) ids.add(image);
        }
        for (const category of doc.menu?.categories ?? []) {
          for (const dish of category.dishes ?? []) {
            const image = relatedID(dish.imageMedia);
            if (image !== undefined) ids.add(image);
          }
        }
      }
      for (const article of publishedNews) {
        const cover = relatedID(article.coverMedia);
        if (cover !== undefined) ids.add(cover);
      }
      return ids.size > 0 ? { id: { in: [...ids] } } : false;
    },
  },
  fields: [
    {
      name: "alt",
      label: adminLabel("Alternativtext"),
      type: "text",
      maxLength: 250,
      required: true,
    },
  ],
  hooks: {
    beforeOperation: [
      async ({ operation, req }) => {
        if (operation !== "create" && operation !== "update") return;
        const file = req.file;
        if (!file) return;
        const t = adminTranslator(req.i18n.language);

        const origin = req.payload.config.serverURL;
        const local =
          !origin || ["localhost", "127.0.0.1", "[::1]"].includes(new URL(origin).hostname);
        if (
          ((!local || configuredDirectory) && !path.isAbsolute(configuredDirectory ?? "")) ||
          (!local && /(?:^|[/\\])(?:hbuilds|public_html)(?:[/\\]|$)/i.test(mediaDirectory))
        ) {
          throw new APIError(
            t("Für Bild-Uploads ist ein absolutes Medienverzeichnis erforderlich."),
            503
          );
        }
        if (operation === "update") {
          throw new APIError(
            t("Laden Sie ein neues Bild hoch und wählen Sie es in der Seite aus."),
            400
          );
        }
        if (!allowedTypes.includes(file.mimetype) || file.size > 8 * 1024 * 1024) {
          throw new APIError(t("JPEG, PNG oder WebP mit höchstens 8 MB verwenden."), 400);
        }

        const metadata = await sharp(file.data, { limitInputPixels: 24_000_000 })
          .metadata()
          .catch(() => null);
        if (
          !metadata?.format ||
          !metadata.width ||
          !metadata.height ||
          metadata.width * metadata.height > 24_000_000 ||
          (metadata.pages ?? 1) > 1 ||
          !["jpeg", "png", "webp"].includes(metadata.format)
        ) {
          throw new APIError(
            t("Ein gültiges Einzelbild mit höchstens 24 Megapixeln verwenden."),
            400
          );
        }

        file.name = `${randomUUID()}.${metadata.format}`;
      },
    ],
  },
  upload: {
    staticDir: mediaDirectory,
    mimeTypes: allowedTypes,
    pasteURL: false,
    crop: false,
    focalPoint: false,
    formatOptions: imageFormat,
    resizeOptions: { width: 1920, height: 1920, fit: "inside", withoutEnlargement: true },
    adminThumbnail: "small",
    handlers: [
      async (_req, { params: { filename } }) => {
        if (!webpFilename.test(filename)) return new Response(null, { status: 404 });
        try {
          const bytes = await readFile(
            path.join(/* turbopackIgnore: true */ mediaDirectory, filename)
          );
          return new Response(new Uint8Array(bytes), {
            headers: {
              "Cache-Control": "private, no-store",
              "Content-Length": String(bytes.length),
              "Content-Type": "image/webp",
              "X-Content-Type-Options": "nosniff",
            },
          });
        } catch (reason) {
          if ((reason as NodeJS.ErrnoException).code === "ENOENT") {
            return new Response(null, { status: 404 });
          }
          throw reason;
        }
      },
    ],
    imageSizes: [
      { name: "small", width: 480, formatOptions: imageFormat },
      { name: "medium", width: 768, formatOptions: imageFormat },
      { name: "large", width: 1200, formatOptions: imageFormat },
      { name: "wide", width: 1600, formatOptions: imageFormat },
    ],
  },
};
