"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { adminTranslator } from "@/cms/admin-copy";
import type { AdminLanguage } from "@/cms/admin-language";
import { populatedMedia } from "@/cms/map-editorial-page";
import type { News } from "@/cms/payload-types";
import { openingBanner } from "@/content/launch-news";
import {
  payloadDocument,
  relationID,
  uploadEditorImage,
} from "@/features/visual-editor/editor-document";
import { EditorToolbar } from "@/features/visual-editor/editor-toolbar";
import styles from "@/features/visual-editor/visual-editor.module.css";
import { NewsArticleView, type NewsEditTarget } from "./news-view";
import newsStyles from "./news.module.css";

const editLabels = {
  heading: "Titelbereich bearbeiten",
  cover: "Titelbild bearbeiten",
  body: "Artikeltext bearbeiten",
} as const;

const berlinDate = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Berlin",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function NewsVisualEditor({
  initialArticle,
  language,
  publishedSlug,
}: {
  initialArticle: News;
  language: AdminLanguage;
  publishedSlug?: string;
}) {
  const t = adminTranslator(language);
  const [article, setArticle] = useState(initialArticle);
  const [publicSlug, setPublicSlug] = useState(publishedSlug);
  const [target, setTarget] = useState<NewsEditTarget | null>(null);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [alt, setAlt] = useState("");
  const [coverOptions, setCoverOptions] = useState(() => {
    const cover = populatedMedia(initialArticle.coverMedia);
    return cover ? [cover] : [];
  });
  const openedBy = useRef<HTMLButtonElement>(null);
  const panelTitle = useRef<HTMLHeadingElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const publicationTime = Date.parse(article.publishedAt);

  useEffect(() => {
    if (target) panelTitle.current?.focus({ preventScroll: true });
  }, [target]);

  function edit(update: Partial<News>) {
    setArticle((previous) => ({ ...previous, ...update }));
    setDirty(true);
    setStatus("");
    setError("");
  }

  function closePanel() {
    setTarget(null);
    setFile(null);
    setAlt("");
    openedBy.current?.focus();
  }

  function openPanel(block: NewsEditTarget, event: MouseEvent<HTMLButtonElement>) {
    openedBy.current = event.currentTarget;
    setFile(null);
    setAlt("");
    setTarget(block);
  }

  async function save(publish: boolean) {
    if (busy) return;
    setBusy(true);
    setStatus("");
    setError("");
    const failure = t("Die Änderung konnte nicht gespeichert werden.");

    try {
      const saved = await payloadDocument<News>(
        await fetch(`/api/news/${article.id}?depth=1&draft=${!publish}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json", "X-Editor-Version": article.updatedAt },
          body: JSON.stringify({
            title: article.title,
            slug: publicSlug ? undefined : article.slug,
            intro: article.intro,
            publishedAt: article.publishedAt || null,
            body: article.body,
            coverAsset: article.coverAsset,
            coverMedia: relationID(article.coverMedia),
            coverVisualization: article.coverVisualization,
            _status: publish ? "published" : "draft",
          }),
        }),
        failure
      );
      setArticle(saved);
      if (publish) setPublicSlug(saved.slug);
      setDirty(false);
      setStatus(publish ? t("Änderungen veröffentlicht.") : t("Entwurf gespeichert."));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : failure);
    } finally {
      setBusy(false);
    }
  }

  async function uploadCover() {
    if (!file || busy) return;
    if (!alt.trim()) {
      setError(t("Geben Sie zuerst einen Alternativtext für das neue Bild ein."));
      return;
    }

    setBusy(true);
    setStatus("");
    setError("");
    const failure = t("Der Upload ist fehlgeschlagen.");
    try {
      const media = await uploadEditorImage(file, alt.trim(), failure);
      setCoverOptions((previous) => [...previous, media]);
      edit({ coverMedia: media, coverAsset: null });
      if (fileInput.current) fileInput.current.value = "";
      setFile(null);
      setAlt("");
      setStatus(t("Bild geladen. Speichern Sie die Seite, um es zu übernehmen."));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : failure);
    } finally {
      setBusy(false);
    }
  }

  function selectCover(value: string) {
    edit({
      coverMedia: coverOptions.find((media) => String(media.id) === value) ?? null,
      coverAsset: value === openingBanner.value ? openingBanner.value : null,
    });
  }

  return (
    <div lang={language}>
      <EditorToolbar
        t={t}
        title={t("Nachricht bearbeiten")}
        adminHref={`/admin/collections/news/${article.id}`}
        publicHref={publicSlug ? `/news/${publicSlug}` : undefined}
        dirty={dirty}
        busy={busy}
        isDraft={article._status === "draft"}
        status={status}
        error={error}
        onSave={(publish) => void save(publish)}
      />
      <div lang="de" className={target ? newsStyles.previewWithPanel : undefined}>
        <NewsArticleView
          article={{ ...article, title: article.title || t("Nachrichtenvorschau") }}
          editControl={(block) => (
            <button
              type="button"
              lang={language}
              className={styles.editRegion}
              aria-pressed={target === block}
              disabled={busy}
              onClick={(event) => openPanel(block, event)}
            >
              <span>{t(editLabels[block])}</span>
            </button>
          )}
        />
      </div>
      {target && (
        <aside
          className={styles.panel}
          aria-labelledby="news-editor-panel"
          onKeyDown={(event) => {
            if (event.key === "Escape" && !busy) closePanel();
          }}
        >
          <div className={styles.panelHeader}>
            <h2 tabIndex={-1} ref={panelTitle} id="news-editor-panel">
              {t(editLabels[target])}
            </h2>
            <button
              type="button"
              onClick={closePanel}
              disabled={busy}
              aria-label={t("Bearbeitung schließen")}
            >
              {t("Schließen")}
            </button>
          </div>
          <fieldset disabled={busy} className={styles.fields}>
            {target === "heading" && (
              <>
                <label>
                  {t("Überschrift")}
                  <input
                    maxLength={160}
                    value={article.title ?? ""}
                    onChange={(event) => edit({ title: event.target.value })}
                  />
                </label>
                {!publicSlug && (
                  <label>
                    {t("URL-Pfad")}
                    <input
                      maxLength={100}
                      value={article.slug ?? ""}
                      onChange={(event) => edit({ slug: event.target.value })}
                    />
                  </label>
                )}
                <label>
                  {t("Veröffentlichungsdatum")}
                  <input
                    type="date"
                    value={
                      Number.isFinite(publicationTime) ? berlinDate.format(publicationTime) : ""
                    }
                    onChange={(event) => {
                      const time = event.currentTarget.valueAsNumber;
                      edit({
                        publishedAt: Number.isFinite(time) ? new Date(time).toISOString() : "",
                      });
                    }}
                  />
                </label>
                <label>
                  {t("Kurztext")}
                  <textarea
                    rows={5}
                    maxLength={420}
                    value={article.intro ?? ""}
                    onChange={(event) => edit({ intro: event.target.value })}
                  />
                </label>
              </>
            )}
            {target === "body" && (
              <label>
                {t("Artikeltext (Markdown)")}
                <textarea
                  rows={14}
                  maxLength={50000}
                  value={article.body ?? ""}
                  onChange={(event) => edit({ body: event.target.value })}
                />
              </label>
            )}
            {target === "cover" && (
              <>
                <label>
                  {t("Titelbild")}
                  <select
                    value={relationID(article.coverMedia) ?? article.coverAsset ?? ""}
                    onChange={(event) => selectCover(event.target.value)}
                  >
                    <option value="">{t("Ohne Bild")}</option>
                    <option value={openingBanner.value}>{openingBanner.label}</option>
                    {coverOptions.map((media) => (
                      <option value={media.id} key={media.id}>
                        {media.alt}
                      </option>
                    ))}
                  </select>
                </label>
                <label className={styles.checkField}>
                  <input
                    type="checkbox"
                    checked={Boolean(article.coverVisualization)}
                    onChange={(event) => edit({ coverVisualization: event.target.checked })}
                  />
                  {t("Als Visualisierung kennzeichnen")}
                </label>
                <label>
                  {t("Neues Bild (JPEG, PNG oder WebP, max. 8 MB)")}
                  <input
                    ref={fileInput}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(event) => setFile(event.currentTarget.files?.[0] ?? null)}
                  />
                </label>
                {file && (
                  <>
                    <label>
                      {t("Alternativtext")}
                      <input
                        maxLength={250}
                        value={alt}
                        onChange={(event) => setAlt(event.target.value)}
                      />
                    </label>
                    <button type="button" onClick={() => void uploadCover()}>
                      {t("Bild hochladen")}
                    </button>
                  </>
                )}
              </>
            )}
          </fieldset>
        </aside>
      )}
    </div>
  );
}
