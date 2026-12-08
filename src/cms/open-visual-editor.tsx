"use client";

import { Button, useLivePreviewContext, useTranslation } from "@payloadcms/ui";
import { adminTranslator } from "./admin-copy";

export function OpenVisualEditor() {
  const { previewURL } = useLivePreviewContext();
  const { i18n } = useTranslation();
  if (!previewURL) return null;

  return (
    <Button
      id="preview-button"
      el="anchor"
      url={previewURL}
      newTab
      buttonStyle="secondary"
      size="small"
      margin={false}
    >
      {adminTranslator(i18n.language)("Seite bearbeiten")}
    </Button>
  );
}
