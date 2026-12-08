import { adminTranslator } from "@/cms/admin-copy";
import { isEditorialSlug } from "@/cms/pages";
import { VisualEditor } from "@/features/visual-editor/visual-editor";
import { getEditorialSession } from "@/lib/editorial-session";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const session = await getEditorialSession();
  return {
    title: adminTranslator(session?.language)("Seite bearbeiten"),
    robots: { index: false, follow: false, noarchive: true },
  };
}

export default async function EditorialEditorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!isEditorialSlug(slug)) notFound();

  const session = await getEditorialSession();
  if (!session) redirect(`/admin/login?redirect=${encodeURIComponent(`/redaktion/${slug}`)}`);

  const { docs } = await session.payload.find({
    collection: "pages",
    where: { slug: { equals: slug } },
    draft: true,
    depth: 1,
    limit: 1,
    overrideAccess: false,
    user: session.user,
  });

  if (!docs[0]) notFound();
  return <VisualEditor initialPage={docs[0]} language={session.language} />;
}
