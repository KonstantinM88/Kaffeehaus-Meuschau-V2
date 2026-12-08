import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { adminTranslator } from "@/cms/admin-copy";
import { BreadcrumbJsonLd, NewsArticleJsonLd } from "@/components/seo/structured-data";
import { getNewsCover, NewsArticleView } from "@/features/news/news-view";
import { getEditorialSession } from "@/lib/editorial-session";
import { getPublishedArticle } from "@/lib/news-repository";

export const dynamic = "force-dynamic";

type ArticleProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: ArticleProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublishedArticle(slug);
  if (!article) return {};

  const title = article.seoTitle || article.title;
  const description = article.seoDescription || article.intro;
  const path = `/news/${article.slug}`;
  const cover = getNewsCover(article);

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      locale: "de_DE",
      title,
      description,
      url: path,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      images: cover ? [{ url: cover.src, alt: cover.alt }] : undefined,
    },
  };
}

export default async function ArticlePage({ params }: ArticleProps) {
  const { slug } = await params;
  const [article, session] = await Promise.all([getPublishedArticle(slug), getEditorialSession()]);
  if (!article) notFound();
  const path = `/news/${article.slug}`;

  return (
    <>
      <BreadcrumbJsonLd
        name={article.title}
        path={path}
        parents={[{ name: "Aktuelles", path: "/news" }]}
      />
      <NewsArticleJsonLd
        title={article.title}
        path={path}
        publishedAt={article.publishedAt}
        updatedAt={article.updatedAt}
        image={getNewsCover(article)}
      />
      {session ? (
        <div className="editor-entry shell">
          <Link
            className="text-link"
            href={`/redaktion/news/${article.id}`}
            lang={session.language}
          >
            {adminTranslator(session.language)("Nachricht bearbeiten")}
          </Link>
        </div>
      ) : null}
      <NewsArticleView article={article} />
    </>
  );
}
