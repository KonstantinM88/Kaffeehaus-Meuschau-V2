"use client";

import Link from "next/link";
import { useEffect } from "react";
import type { AdminTranslator } from "@/cms/admin-copy";
import styles from "./visual-editor.module.css";

type EditorToolbarProps = {
  t: AdminTranslator;
  title: string;
  adminHref: string;
  publicHref?: string;
  dirty: boolean;
  busy: boolean;
  isDraft: boolean;
  status: string;
  error: string;
  onSave: (publish: boolean) => void;
};

function warnBeforeUnload(event: BeforeUnloadEvent) {
  event.preventDefault();
}

export function EditorToolbar({
  t,
  title,
  adminHref,
  publicHref,
  dirty,
  busy,
  isDraft,
  status,
  error,
  onSave,
}: EditorToolbarProps) {
  useEffect(() => {
    if (!dirty) return;
    window.addEventListener("beforeunload", warnBeforeUnload);
    return () => window.removeEventListener("beforeunload", warnBeforeUnload);
  }, [dirty]);

  function confirmNavigation(event: { preventDefault(): void }) {
    if (!dirty) return;
    if (window.confirm(t("Ungespeicherte Änderungen verwerfen?"))) {
      window.removeEventListener("beforeunload", warnBeforeUnload);
    } else {
      event.preventDefault();
    }
  }

  return (
    <header className={styles.toolbar}>
      <div className={styles.toolbarContent}>
        <strong>{title}</strong>
        <Link
          className={styles.adminLink}
          href={adminHref}
          prefetch={false}
          onNavigate={confirmNavigation}
        >
          <span aria-hidden="true">←</span> {t("Zurück zu Payload")}
        </Link>
        {publicHref && (
          <Link href={publicHref} onNavigate={confirmNavigation}>
            {t("Veröffentlichte Seite")}
          </Link>
        )}
        <div className={styles.actions}>
          <button type="button" onClick={() => onSave(false)} disabled={busy || !dirty}>
            {t("Entwurf speichern")}
          </button>
          <button
            type="button"
            onClick={() => onSave(true)}
            disabled={busy || (!dirty && !isDraft)}
          >
            {t("Veröffentlichen")}
          </button>
        </div>
        {status && <p role="status">{status}</p>}
        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}
      </div>
    </header>
  );
}
