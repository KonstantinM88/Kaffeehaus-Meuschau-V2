import Link from "next/link";
import type { ReactNode } from "react";
import { populatedMedia, responsiveImage } from "@/cms/map-editorial-page";
import type { News } from "@/cms/payload-types";
import { EditorialImage } from "@/components/ui/editorial-image";
import { ArrowUpRight } from "@/components/ui/icons";
import { openingBanner } from "@/content/launch-news";
import { NewsMarkdown } from "./news-markdown";
import styles from "./news.module.css";

export type NewsCoverFields = Pick<News, "coverMedia" | "coverAsset" | "coverVisualization">;
export type NewsArticleContent = NewsCoverFields &
  Pick<News, "title" | "intro" | "body" | "publishedAt">;
export type NewsSummary = NewsCoverFields &
  Pick<News, "id" | "slug" | "title" | "intro" | "publishedAt">;
export type NewsEditTarget = "heading" | "cover" | "body";

const dateFormatter = new Intl.DateTimeFormat("de-DE", {
  dateStyle: "long",
  timeZone: "Europe/Berlin",
});

export function getNewsCover(article: NewsCoverFields) {
  const media = populatedMedia(article.coverMedia);
  const responsive = responsiveImage(media);
  if (responsive) {
    return {
      src: responsive.src,
      responsive,
      alt: media?.alt ?? "",
      label: article.coverVisualization ? "Visualisierung" : undefined,
    };
  }
  if (article.coverAsset === openingBanner.value) {
    return {
      src: openingBanner.src,
      responsive: undefined,
      alt: openingBanner.alt,
      label: "KI-Visualisierung",
    };
  }
  return null;
}

function NewsDate({ value }: { value?: string | null }) {
  if (!value || !Number.isFinite(Date.parse(value))) return null;
  return (
    <time className={styles.date} dateTime={value}>
      {dateFormatter.format(new Date(value))}
    </time>
  );
}

export function NewsCover({
  article,
  eager,
  sizes,
}: {
  article: NewsCoverFields;
  eager?: boolean;
  sizes: string;
}) {
  const cover = getNewsCover(article);
  if (!cover) return null;
  return (
    <figure className={styles.cover}>
      <EditorialImage
        src={cover.src}
        responsive={cover.responsive}
        alt={cover.alt}
        sizes={sizes}
        eager={eager}
      />
      {cover.label ? <figcaption className={styles.coverLabel}>{cover.label}</figcaption> : null}
    </figure>
  );
}

export function NewsCard({ article, featured }: { article: NewsSummary; featured?: boolean }) {
  const heading = `news-title-${article.id}`;

  return (
    <article className={featured ? `${styles.card} ${styles.featured}` : styles.card}>
      <Link href={`/news/${article.slug}`} aria-labelledby={heading}>
        <NewsCover
          article={article}
          eager={featured}
          sizes={
            featured
              ? "(max-width: 900px) 100vw, (max-width: 1288px) 55vw, 680px"
              : "(max-width: 760px) 100vw, (max-width: 1288px) 50vw, 602px"
          }
        />
        <div className={styles.cardCopy}>
          <NewsDate value={article.publishedAt} />
          <h2 id={heading}>{article.title}</h2>
          <p>{article.intro}</p>
          <span className={styles.cardAction} aria-hidden="true">
            Weiterlesen <ArrowUpRight />
          </span>
        </div>
      </Link>
    </article>
  );
}

export function NewsArticleView({
  article,
  editControl,
}: {
  article: NewsArticleContent;
  editControl?: (target: NewsEditTarget) => ReactNode;
}) {
  const heading = (
    <>
      <NewsDate value={article.publishedAt} />
      <h1>{article.title}</h1>
      <p>{article.intro}</p>
    </>
  );
  const cover = (
    <NewsCover
      article={article}
      eager
      sizes="(max-width: 760px) 100vw, (max-width: 1120px) 95vw, 1060px"
    />
  );
  const body = <NewsMarkdown body={article.body} />;

  return (
    <article className={`shell ${styles.article}`}>
      <header className={styles.articleHeader}>
        <Link className="text-link" href="/news">
          ← Alle Neuigkeiten
        </Link>
        {editControl ? (
          <div className={`${styles.editable} ${styles.editableHeading}`}>
            {heading}
            {editControl("heading")}
          </div>
        ) : (
          heading
        )}
      </header>
      {editControl ? (
        <div className={styles.editable}>
          {cover}
          {editControl("cover")}
        </div>
      ) : (
        cover
      )}
      <div className={styles.body}>
        {editControl ? (
          <div className={styles.editable}>
            {body}
            {editControl("body")}
          </div>
        ) : (
          body
        )}
        <Link className="button button--accent" href="/anfrage">
          Veranstaltung anfragen
        </Link>
      </div>
    </article>
  );
}
