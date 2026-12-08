import type { Metadata } from "next";
import Link from "next/link";
import { adminTranslator } from "@/cms/admin-copy";
import { BreadcrumbJsonLd } from "@/components/seo/structured-data";
import { menuPageSlug } from "@/content/cafe-menu";
import { MenuPageView } from "@/features/menu/menu-page-view";
import { getPublishedMenuPage } from "@/lib/editorial-page-repository";
import { getEditorialSession } from "@/lib/editorial-session";

const path = `/${menuPageSlug}`;

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { menu } = await getPublishedMenuPage();
  return { title: "Speisekarte", description: menu.description, alternates: { canonical: path } };
}

export default async function SpeisekartePage() {
  const [{ menu, hasDocument }, session] = await Promise.all([
    getPublishedMenuPage(),
    getEditorialSession(),
  ]);

  return (
    <>
      <BreadcrumbJsonLd name="Speisekarte" path={path} />
      {session && hasDocument ? (
        <div className="editor-entry shell">
          <Link className="text-link" href={`/redaktion${path}`} lang={session.language}>
            {adminTranslator(session.language)("Seite bearbeiten")}
          </Link>
        </div>
      ) : null}
      <MenuPageView menu={menu} />
    </>
  );
}
