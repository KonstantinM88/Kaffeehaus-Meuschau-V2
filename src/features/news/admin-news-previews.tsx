"use client";

import { useFormFields, useTranslation } from "@payloadcms/ui";
import { useEffect, useRef, useState } from "react";
import { adminTranslator } from "@/cms/admin-copy";
import type { Media } from "@/cms/payload-types";
import { openingBanner } from "@/content/launch-news";
import { NewsMarkdown } from "./news-markdown";
import {
  newsPreviewPath,
  newsPreviewReady,
  newsPreviewUpdate,
  type NewsPreviewMessage,
} from "./news-preview-messages";
import { getNewsCover, NewsCover } from "./news-view";
import styles from "./admin-news-previews.module.css";
import newsStyles from "./news.module.css";

function useNewsText(name: string) {
  return useFormFields(([fields]) => {
    const value = fields[name]?.value;
    return typeof value === "string" ? value : "";
  });
}

function useNewsCover() {
  const mediaID = useFormFields(([fields]) => {
    const value = fields.coverMedia?.value;
    const id = value && typeof value === "object" && "id" in value ? value.id : value;
    const number = typeof id === "string" ? Number(id) : id;
    return typeof number === "number" && Number.isSafeInteger(number) && number > 0 ? number : null;
  });
  const asset = useNewsText("coverAsset");
  const coverVisualization = useFormFields(([fields]) => fields.coverVisualization?.value === true);
  const [resolved, setResolved] = useState<{ id: number; media: Media | null }>();

  useEffect(() => {
    if (mediaID === null) return;
    const controller = new AbortController();
    void fetch(`/api/media/${mediaID}?depth=0`, { signal: controller.signal })
      .then(async (response) => {
        const media = response.ok ? ((await response.json()) as Media) : null;
        if (!controller.signal.aborted) {
          setResolved({ id: mediaID, media: media?.id === mediaID ? media : null });
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) setResolved({ id: mediaID, media: null });
      });
    return () => controller.abort();
  }, [mediaID]);

  const coverMedia = resolved?.id === mediaID ? resolved.media : null;
  const coverAsset = asset === openingBanner.value ? openingBanner.value : null;
  const loading = mediaID !== null && resolved?.id !== mediaID;

  return {
    coverMedia,
    coverAsset,
    coverVisualization,
    loading,
    failed: mediaID !== null && !loading && !coverMedia,
  };
}

export function MarkdownPreview() {
  const { i18n } = useTranslation();
  const t = adminTranslator(i18n.language);
  const body = useNewsText("body");

  return (
    <details className={styles.markdown} open>
      <summary>{t("Markdown-Vorschau")}</summary>
      {body.trim() ? (
        <div className={`${newsStyles.body} ${styles.markdownBody}`}>
          <NewsMarkdown body={body} />
        </div>
      ) : (
        <p>{t("Der formatierte Artikeltext erscheint hier.")}</p>
      )}
    </details>
  );
}

export function CoverPreview() {
  const { i18n } = useTranslation();
  const t = adminTranslator(i18n.language);
  const cover = useNewsCover();
  const hasCover = !cover.loading && getNewsCover(cover);

  return (
    <section className={styles.cover} aria-label={t("Titelbild-Vorschau")}>
      <h3>{t("Titelbild-Vorschau")}</h3>
      {cover.loading && <p role="status">{t("Das Titelbild wird geladen …")}</p>}
      {cover.failed && (
        <p role="status">{t("Das ausgewählte Titelbild konnte nicht geladen werden.")}</p>
      )}
      {hasCover && <NewsCover article={cover} sizes="(max-width: 700px) 90vw, 680px" />}
      {!cover.loading && !cover.failed && !hasCover && <p>{t("Kein Titelbild ausgewählt.")}</p>}
    </section>
  );
}

export function PagePreview() {
  const { i18n } = useTranslation();
  const t = adminTranslator(i18n.language);
  const iframe = useRef<HTMLIFrameElement>(null);
  const [ready, setReady] = useState(false);
  const title = useNewsText("title") || t("Nachrichtenvorschau");
  const intro = useNewsText("intro");
  const body = useNewsText("body");
  const date = useNewsText("publishedAt");
  const publishedAt = Number.isFinite(Date.parse(date)) ? date : "";
  const { coverMedia, coverAsset, coverVisualization, loading } = useNewsCover();

  useEffect(() => {
    function onReady(event: MessageEvent) {
      if (
        event.origin === window.location.origin &&
        event.source === iframe.current?.contentWindow &&
        event.data === newsPreviewReady
      ) {
        setReady(true);
      }
    }

    window.addEventListener("message", onReady);
    return () => window.removeEventListener("message", onReady);
  }, []);

  useEffect(() => {
    if (!ready || loading) return;
    const message: NewsPreviewMessage = {
      type: newsPreviewUpdate,
      article: { title, intro, body, publishedAt, coverMedia, coverAsset, coverVisualization },
    };
    iframe.current?.contentWindow?.postMessage(message, window.location.origin);
  }, [ready, loading, title, intro, body, publishedAt, coverMedia, coverAsset, coverVisualization]);

  return (
    <div>
      <p>{t("Die Vorschau zeigt Ihre aktuellen Eingaben, auch vor dem Speichern.")}</p>
      <iframe
        ref={iframe}
        className={styles.frame}
        src={newsPreviewPath}
        title={t("Seitenvorschau")}
      />
    </div>
  );
}
