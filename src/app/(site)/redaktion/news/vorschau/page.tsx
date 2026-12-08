import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { adminTranslator } from "@/cms/admin-copy";
import { NewsPreviewFrame } from "@/features/news/news-preview-frame";
import { getEditorialSession } from "@/lib/editorial-session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Nachrichtenvorschau",
  robots: { index: false, follow: false, noarchive: true },
};

export default async function NewsFormPreview() {
  const session = await getEditorialSession();
  if (!session) notFound();

  return (
    <NewsPreviewFrame
      waitingText={adminTranslator(session.language)("Die Seitenvorschau wird geladen …")}
      lang={session.language}
    />
  );
}
