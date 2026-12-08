import type { NewsArticleContent } from "./news-view";

export const newsPreviewPath = "/redaktion/news/vorschau";
export const newsPreviewReady = "kaffeehaus:news-preview-ready";
export const newsPreviewUpdate = "kaffeehaus:news-preview-update";

export type NewsPreviewMessage = {
  type: typeof newsPreviewUpdate;
  article: NewsArticleContent;
};
