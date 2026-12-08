import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { NewsVisualEditor } from "@/features/news/news-visual-editor";
import { getEditorialSession } from "@/lib/editorial-session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Nachricht bearbeiten",
  robots: { index: false, follow: false, noarchive: true },
};

export default async function NewsEditorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const articleID = Number(id);
  if (!/^\d+$/.test(id) || !Number.isSafeInteger(articleID) || articleID < 1) notFound();

  const session = await getEditorialSession();
  if (!session) redirect(`/admin/login?redirect=${encodeURIComponent(`/redaktion/news/${id}`)}`);

  const [article, published] = await Promise.all([
    session.payload.findByID({
      collection: "news",
      id: articleID,
      draft: true,
      depth: 1,
      disableErrors: true,
      overrideAccess: false,
      user: session.user,
    }),
    session.payload.findByID({
      collection: "news",
      id: articleID,
      depth: 0,
      disableErrors: true,
      overrideAccess: false,
      user: session.user,
      select: { _status: true, slug: true },
    }),
  ]);
  if (!article) notFound();

  return (
    <NewsVisualEditor
      initialArticle={article}
      language={session.language}
      publishedSlug={published?._status === "published" ? published.slug : undefined}
    />
  );
}
