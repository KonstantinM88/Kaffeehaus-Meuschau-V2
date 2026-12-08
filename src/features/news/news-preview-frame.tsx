"use client";

import { useEffect, useState } from "react";
import {
  newsPreviewReady,
  newsPreviewUpdate,
  type NewsPreviewMessage,
} from "./news-preview-messages";
import { NewsArticleView, type NewsArticleContent } from "./news-view";

export function NewsPreviewFrame({ waitingText, lang }: { waitingText: string; lang: string }) {
  const [article, setArticle] = useState<NewsArticleContent>();

  useEffect(() => {
    const parent = window.parent;
    if (parent === window) return;
    const origin = window.location.origin;

    function update(event: MessageEvent<NewsPreviewMessage>) {
      if (
        event.origin === origin &&
        event.source === parent &&
        event.data?.type === newsPreviewUpdate
      ) {
        setArticle(event.data.article);
      }
    }

    window.addEventListener("message", update);
    parent.postMessage(newsPreviewReady, origin);
    return () => window.removeEventListener("message", update);
  }, []);

  return article ? (
    <NewsArticleView article={article} />
  ) : (
    <p className="editor-entry shell" lang={lang} role="status">
      {waitingText}
    </p>
  );
}
