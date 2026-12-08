import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_menu_categories_dishes_example" AS ENUM('bauernfruehstueck', 'strammer-max', 'soljanka', 'brezelknusper-obazda', 'paprika-kartoffelecken', 'herzhaftes-genussbrett');
  CREATE TYPE "public"."enum__pages_v_version_menu_categories_dishes_example" AS ENUM('bauernfruehstueck', 'strammer-max', 'soljanka', 'brezelknusper-obazda', 'paprika-kartoffelecken', 'herzhaftes-genussbrett');
  CREATE TABLE "pages_menu_categories_dishes" (
    "_order" integer NOT NULL,
    "_parent_id" varchar NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "name" varchar,
    "description" varchar,
    "price" varchar,
    "tag" varchar,
    "example" "enum_pages_menu_categories_dishes_example",
    "image_media_id" integer
  );

  CREATE TABLE "pages_menu_categories" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "label" varchar,
    "description" varchar
  );

  CREATE TABLE "pages_menu_buffet_formats" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "title" varchar,
    "text" varchar
  );

  CREATE TABLE "_pages_v_version_menu_categories_dishes" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "name" varchar,
    "description" varchar,
    "price" varchar,
    "tag" varchar,
    "example" "enum__pages_v_version_menu_categories_dishes_example",
    "image_media_id" integer,
    "_uuid" varchar
  );

  CREATE TABLE "_pages_v_version_menu_categories" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "label" varchar,
    "description" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_pages_v_version_menu_buffet_formats" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "title" varchar,
    "text" varchar,
    "_uuid" varchar
  );

  ALTER TABLE "pages" ADD COLUMN "menu_accent" varchar;
  ALTER TABLE "pages" ADD COLUMN "menu_hero_caption" varchar;
  ALTER TABLE "pages" ADD COLUMN "menu_hero_note" varchar;
  ALTER TABLE "pages" ADD COLUMN "menu_intro_eyebrow" varchar;
  ALTER TABLE "pages" ADD COLUMN "menu_intro_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "menu_intro_text" varchar;
  ALTER TABLE "pages" ADD COLUMN "menu_price_note" varchar;
  ALTER TABLE "pages" ADD COLUMN "menu_buffet_eyebrow" varchar;
  ALTER TABLE "pages" ADD COLUMN "menu_buffet_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "menu_buffet_text" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_menu_accent" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_menu_hero_caption" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_menu_hero_note" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_menu_intro_eyebrow" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_menu_intro_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_menu_intro_text" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_menu_price_note" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_menu_buffet_eyebrow" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_menu_buffet_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_menu_buffet_text" varchar;
  ALTER TABLE "pages_menu_categories_dishes" ADD CONSTRAINT "pages_menu_categories_dishes_image_media_id_media_id_fk" FOREIGN KEY ("image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_menu_categories_dishes" ADD CONSTRAINT "pages_menu_categories_dishes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_menu_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_menu_categories" ADD CONSTRAINT "pages_menu_categories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_menu_buffet_formats" ADD CONSTRAINT "pages_menu_buffet_formats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_menu_categories_dishes" ADD CONSTRAINT "_pages_v_version_menu_categories_dishes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_version_menu_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_menu_categories_dishes" ADD CONSTRAINT "_pages_v_version_menu_categories_dishes_image_media_85c2b466_fk" FOREIGN KEY ("image_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_version_menu_categories" ADD CONSTRAINT "_pages_v_version_menu_categories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_menu_buffet_formats" ADD CONSTRAINT "_pages_v_version_menu_buffet_formats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_menu_categories_dishes_order_idx" ON "pages_menu_categories_dishes" USING btree ("_order");
  CREATE INDEX "pages_menu_categories_dishes_parent_id_idx" ON "pages_menu_categories_dishes" USING btree ("_parent_id");
  CREATE INDEX "pages_menu_categories_dishes_image_media_idx" ON "pages_menu_categories_dishes" USING btree ("image_media_id");
  CREATE INDEX "pages_menu_categories_order_idx" ON "pages_menu_categories" USING btree ("_order");
  CREATE INDEX "pages_menu_categories_parent_id_idx" ON "pages_menu_categories" USING btree ("_parent_id");
  CREATE INDEX "pages_menu_buffet_formats_order_idx" ON "pages_menu_buffet_formats" USING btree ("_order");
  CREATE INDEX "pages_menu_buffet_formats_parent_id_idx" ON "pages_menu_buffet_formats" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_menu_categories_dishes_order_idx" ON "_pages_v_version_menu_categories_dishes" USING btree ("_order");
  CREATE INDEX "_pages_v_version_menu_categories_dishes_parent_id_idx" ON "_pages_v_version_menu_categories_dishes" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_menu_categories_dishes_image_media_idx" ON "_pages_v_version_menu_categories_dishes" USING btree ("image_media_id");
  CREATE INDEX "_pages_v_version_menu_categories_order_idx" ON "_pages_v_version_menu_categories" USING btree ("_order");
  CREATE INDEX "_pages_v_version_menu_categories_parent_id_idx" ON "_pages_v_version_menu_categories" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_menu_buffet_formats_order_idx" ON "_pages_v_version_menu_buffet_formats" USING btree ("_order");
  CREATE INDEX "_pages_v_version_menu_buffet_formats_parent_id_idx" ON "_pages_v_version_menu_buffet_formats" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_menu_categories_dishes" CASCADE;
  DROP TABLE "pages_menu_categories" CASCADE;
  DROP TABLE "pages_menu_buffet_formats" CASCADE;
  DROP TABLE "_pages_v_version_menu_categories_dishes" CASCADE;
  DROP TABLE "_pages_v_version_menu_categories" CASCADE;
  DROP TABLE "_pages_v_version_menu_buffet_formats" CASCADE;
  ALTER TABLE "pages" DROP COLUMN "menu_accent";
  ALTER TABLE "pages" DROP COLUMN "menu_hero_caption";
  ALTER TABLE "pages" DROP COLUMN "menu_hero_note";
  ALTER TABLE "pages" DROP COLUMN "menu_intro_eyebrow";
  ALTER TABLE "pages" DROP COLUMN "menu_intro_title";
  ALTER TABLE "pages" DROP COLUMN "menu_intro_text";
  ALTER TABLE "pages" DROP COLUMN "menu_price_note";
  ALTER TABLE "pages" DROP COLUMN "menu_buffet_eyebrow";
  ALTER TABLE "pages" DROP COLUMN "menu_buffet_title";
  ALTER TABLE "pages" DROP COLUMN "menu_buffet_text";
  ALTER TABLE "_pages_v" DROP COLUMN "version_menu_accent";
  ALTER TABLE "_pages_v" DROP COLUMN "version_menu_hero_caption";
  ALTER TABLE "_pages_v" DROP COLUMN "version_menu_hero_note";
  ALTER TABLE "_pages_v" DROP COLUMN "version_menu_intro_eyebrow";
  ALTER TABLE "_pages_v" DROP COLUMN "version_menu_intro_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_menu_intro_text";
  ALTER TABLE "_pages_v" DROP COLUMN "version_menu_price_note";
  ALTER TABLE "_pages_v" DROP COLUMN "version_menu_buffet_eyebrow";
  ALTER TABLE "_pages_v" DROP COLUMN "version_menu_buffet_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_menu_buffet_text";
  DROP TYPE "public"."enum_pages_menu_categories_dishes_example";
  DROP TYPE "public"."enum__pages_v_version_menu_categories_dishes_example";`)
}
