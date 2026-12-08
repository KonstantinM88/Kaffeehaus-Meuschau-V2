import { postgresAdapter } from "@payloadcms/db-postgres";
import { de } from "@payloadcms/translations/languages/de";
import { ru } from "@payloadcms/translations/languages/ru";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildConfig } from "payload";
import sharp from "sharp";
import { defaultAdminLanguage } from "./cms/admin-language";
import { Media } from "./cms/media";
import { News } from "./cms/news";
import { Pages } from "./cms/pages";
import { Users } from "./cms/users";

const sourceDir = path.dirname(fileURLToPath(import.meta.url));

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: { titleSuffix: " – Kaffeehaus Meuschau" },
    components: {
      afterNavLinks: ["/features/admin-menu/menu-nav-link#MenuNavLink"],
      views: {
        menu: { path: "/menu", exact: true, Component: "/features/admin-menu/menu-view#MenuView" },
      },
    },
    importMap: {
      baseDir: sourceDir,
      importMapFile: path.join(sourceDir, "app/(payload)/admin/importMap.ts"),
    },
  },
  collections: [Pages, News, Media, Users],
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL, max: 5 },
    push: false,
    disableCreateDatabase: true,
    migrationDir: path.join(sourceDir, "cms/migrations"),
  }),
  graphQL: { disable: true },
  i18n: { fallbackLanguage: defaultAdminLanguage, supportedLanguages: { de, ru } },
  secret: process.env.PAYLOAD_SECRET ?? "",
  serverURL: process.env.NEXT_PUBLIC_SITE_URL ?? "",
  sharp,
  typescript: { outputFile: path.join(sourceDir, "cms/payload-types.ts") },
  upload: { limits: { fileSize: 8 * 1024 * 1024 }, abortOnLimit: true },
});
