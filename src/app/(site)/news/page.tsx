import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { adminTranslator } from "@/cms/admin-copy";
import { BreadcrumbJsonLd } from "@/components/seo/structured-data";
import { NewsCard } from "@/features/news/news-view";
import styles from "@/features/news/news.module.css";
import { getEditorialSession } from "@/lib/editorial-session";
import { getPublishedNews } from "@/lib/news-repository";

export const dynamic = "force-dynamic";

type NewsIndexProps = { searchParams: Promise<{ page?: string | string[] }> };

function pageNumber(value: string | string[] | undefined) {
  if (typeof value !== "string") return 1;
  const number = Number(value);
  return Number.isSafeInteger(number) && number > 0 ? number : 1;
}

function pageHref(page: number) {
  return page > 1 ? `/news?page=${page}` : "/news";
}

export async function generateMetadata({ searchParams }: NewsIndexProps): Promise<Metadata> {
  const page = pageNumber((await searchParams).page);
  return {
    title: "Aktuelles",
    description: "Neuigkeiten zur Eröffnung und zu Veranstaltungen im Kaffeehaus Meuschau.",
    alternates: { canonical: pageHref(page) },
  };
}

export default async function NewsIndex({ searchParams }: NewsIndexProps) {
  const page = pageNumber((await searchParams).page);
  const [{ docs, totalPages }, session] = await Promise.all([
    getPublishedNews(page),
    getEditorialSession(),
  ]);
  if (page > 1 && page > totalPages) notFound();

  return (
    <section className={`shell ${styles.archive}`}>
      <BreadcrumbJsonLd name="Aktuelles" path={pageHref(page)} />
      <header className={styles.archiveHeader}>
        <h1>Aktuelles</h1>
        <p>Neuigkeiten zur Eröffnung und zu Veranstaltungen in Merseburg-Meuschau.</p>
        {session ? (
          <Link className="text-link" href="/admin/collections/news" lang={session.language}>
            {adminTranslator(session.language)("Nachrichten verwalten")}
          </Link>
        ) : null}
      </header>
      {docs.length > 0 ? (
        <div className={styles.grid}>
          {docs.map((article, index) => (
            <NewsCard key={article.id} article={article} featured={index === 0} />
          ))}
        </div>
      ) : (
        <p>Derzeit gibt es keine veröffentlichten Neuigkeiten.</p>
      )}
      {totalPages > 1 ? (
        <nav className={styles.pagination} aria-label="Weitere Neuigkeiten">
          {page > 1 ? (
            <Link className="text-link" href={pageHref(page - 1)} rel="prev">
              ← Neuere Beiträge
            </Link>
          ) : null}
          {page < totalPages ? (
            <Link className="text-link" href={pageHref(page + 1)} rel="next">
              Ältere Beiträge →
            </Link>
          ) : null}
        </nav>
      ) : null}
    </section>
  );
}
