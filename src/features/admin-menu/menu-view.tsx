import { DefaultTemplate } from "@payloadcms/next/templates";
import { redirect } from "next/navigation";
import type { AdminViewServerProps } from "payload";
import { adminTranslator } from "@/cms/admin-copy";
import { menuPageSlug } from "@/content/cafe-menu";
import { MenuManager } from "./menu-manager";
import styles from "./menu-manager.module.css";

export async function MenuView(props: AdminViewServerProps) {
  const { req, visibleEntities } = props.initPageResult;
  if (!req.user) redirect("/admin/login?redirect=%2Fadmin%2Fmenu");

  const { docs } = await req.payload.find({
    collection: "pages",
    where: { slug: { equals: menuPageSlug } },
    draft: true,
    depth: 1,
    limit: 1,
    overrideAccess: false,
    req,
  });
  const page = docs[0];
  const t = adminTranslator(req.i18n.language);

  return (
    <DefaultTemplate {...props} req={req} visibleEntities={visibleEntities}>
      {page ? (
        <MenuManager initialPage={page} />
      ) : (
        <section className={styles.manager}>
          <h1>{t("Menüverwaltung")}</h1>
          <p>{t("Die Speisekarte ist noch nicht in Payload vorhanden.")}</p>
        </section>
      )}
    </DefaultTemplate>
  );
}
