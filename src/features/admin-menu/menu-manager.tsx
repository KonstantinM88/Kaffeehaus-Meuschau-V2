"use client";

import { useTranslation } from "@payloadcms/ui";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { adminTranslator } from "@/cms/admin-copy";
import { populatedMedia, responsiveImage } from "@/cms/map-editorial-page";
import type { MenuCategoryData, MenuDishData } from "@/cms/map-menu-page";
import type { Media, Page } from "@/cms/payload-types";
import { cafeMenu } from "@/content/cafe-menu";
import styles from "./menu-manager.module.css";

type DishLocation = { category: number; index: number };
type DishEditor = {
  kind: "dish";
  original?: DishLocation;
  categoryIndex: number;
  dish: MenuDishData;
  file?: File;
};
type CategoryEditor = { kind: "category"; index?: number; category: MenuCategoryData };
type Editor = DishEditor | CategoryEditor;

const examples = new Map(cafeMenu.items.map((item) => [item.id, item]));

async function saveResponse<T>(response: Response, fallback: string): Promise<T> {
  const result = await response.json().catch(() => null);
  if (!response.ok || !result?.doc) throw new Error(result?.errors?.[0]?.message ?? fallback);
  return result.doc as T;
}

function saveDish(categories: MenuCategoryData[], entry: DishEditor) {
  return categories.map((category, index) => {
    const dishes = [...(category.dishes ?? [])];
    if (entry.original?.category === index) {
      dishes.splice(
        entry.original.index,
        1,
        ...(entry.categoryIndex === index ? [entry.dish] : [])
      );
    }
    if (entry.categoryIndex === index && entry.original?.category !== index) {
      dishes.push({ ...entry.dish, id: undefined });
    }
    return { ...category, dishes };
  });
}

function DishImage({
  dish,
  fileURL,
  large,
}: {
  dish: MenuDishData;
  fileURL?: string;
  large?: boolean;
}) {
  const media = populatedMedia(dish.imageMedia);
  const image = responsiveImage(media);
  const example = dish.example ? examples.get(dish.example) : undefined;
  const src = fileURL ?? image?.src ?? example?.imageMobile;
  if (!src) return null;

  return (
    // Local file previews and Payload WebP variants are already served at the appropriate size.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={large ? styles.previewImage : styles.thumb}
      src={src}
      srcSet={fileURL ? undefined : image?.srcSet}
      sizes={large ? "(max-width: 760px) 90vw, 460px" : "72px"}
      loading="lazy"
      alt={large ? (media?.alt ?? dish.name) : ""}
    />
  );
}

export function MenuManager({ initialPage }: { initialPage: Page }) {
  const { i18n } = useTranslation();
  const t = adminTranslator(i18n.language);
  const [page, setPage] = useState(initialPage);
  const [filter, setFilter] = useState<number | "all">("all");
  const [editor, setEditor] = useState<Editor | null>(null);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [fileURL, setFileURL] = useState<string>();
  const formHeading = useRef<HTMLHeadingElement>(null);
  const photoInput = useRef<HTMLInputElement>(null);
  const editing = editor !== null;
  const categories = page.menu?.categories ?? [];
  const dishes = categories.flatMap((category, categoryIndex) =>
    (category.dishes ?? []).map((dish, index) => ({ dish, category, categoryIndex, index }))
  );
  const visibleDishes =
    filter === "all" ? dishes : dishes.filter((dish) => dish.categoryIndex === filter);

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  useEffect(() => {
    if (fileURL) return () => URL.revokeObjectURL(fileURL);
  }, [fileURL]);

  useEffect(() => {
    if (editing) formHeading.current?.focus();
  }, [editing]);

  function canDiscard() {
    return !dirty || window.confirm(t("Ungespeicherte Änderungen verwerfen?"));
  }

  function clearFileChoice() {
    setFileURL(undefined);
    if (photoInput.current) photoInput.current.value = "";
  }

  function open(next: Editor | null) {
    if (busy || !canDiscard()) return;
    setEditor(next);
    clearFileChoice();
    setDirty(false);
    setStatus("");
    setError("");
  }

  function edit(next: Editor) {
    if (next.kind === "dish" && next.file !== (editor?.kind === "dish" ? editor.file : undefined)) {
      if (next.file) setFileURL(URL.createObjectURL(next.file));
      else clearFileChoice();
    }
    setEditor(next);
    setDirty(true);
    setError("");
  }

  async function persist(
    prepare: () => MenuCategoryData[] | Promise<MenuCategoryData[]>,
    publish = false
  ) {
    if (busy) return;
    setBusy(true);
    setStatus("");
    setError("");
    try {
      const next = await prepare();
      const response = await fetch(`/api/pages/${page.id}?depth=1&draft=${!publish}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", "X-Editor-Version": page.updatedAt },
        body: JSON.stringify({
          menu: {
            ...page.menu,
            categories: next.map((category) => ({
              ...category,
              dishes: category.dishes?.map((dish) => ({
                ...dish,
                imageMedia: populatedMedia(dish.imageMedia)?.id ?? dish.imageMedia,
              })),
            })),
          },
          _status: publish ? "published" : "draft",
        }),
      });
      const updated = await saveResponse<Page>(
        response,
        t("Die Änderung konnte nicht gespeichert werden.")
      );
      setPage(updated);
      setEditor(null);
      setFileURL(undefined);
      setDirty(false);
      setStatus(publish ? t("Änderungen veröffentlicht.") : t("Entwurf gespeichert."));
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : t("Die Änderung konnte nicht gespeichert werden.")
      );
    } finally {
      setBusy(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editor) return;
    if (editor.kind === "category") {
      if (!editor.category.label.trim()) return;
      const category = { ...editor.category, label: editor.category.label.trim() };
      if (editor.index === undefined) {
        void persist(() => [...categories, category]);
      } else {
        void persist(() =>
          categories.map((entry, index) => (index === editor.index ? category : entry))
        );
      }
      return;
    }

    if (!categories[editor.categoryIndex]) {
      setError(t("Wählen Sie eine Kategorie oder legen Sie zuerst eine an."));
      return;
    }
    const name = editor.dish.name.trim();
    if (!name) return;
    void persist(async () => {
      let updated = { ...editor, dish: { ...editor.dish, name } };
      if (editor.file) {
        const body = new FormData();
        body.set("file", editor.file);
        body.set("_payload", JSON.stringify({ alt: `Beispielabbildung: ${name}`.slice(0, 250) }));
        const response = await fetch("/api/media", { method: "POST", body });
        const media = await saveResponse<Media>(response, t("Der Upload ist fehlgeschlagen."));
        updated = { ...updated, file: undefined, dish: { ...updated.dish, imageMedia: media } };
        setEditor(updated);
        clearFileChoice();
      }
      return saveDish(categories, updated);
    });
  }

  function remove() {
    if (editor?.kind === "category" && editor.index !== undefined) {
      const question = editor.category.dishes?.length
        ? t("Kategorie und alle enthaltenen Gerichte entfernen?")
        : t("Kategorie entfernen?");
      if (!window.confirm(question)) return;
      void persist(() => categories.filter((_, index) => index !== editor.index));
      setFilter("all");
    } else if (
      editor?.kind === "dish" &&
      editor.original &&
      window.confirm(t("Gericht aus der Karte entfernen?"))
    ) {
      const { category, index } = editor.original;
      void persist(() =>
        categories.map((entry, position) =>
          position === category
            ? { ...entry, dishes: entry.dishes?.filter((_, dishIndex) => dishIndex !== index) }
            : entry
        )
      );
    }
  }

  const selectedExample =
    editor?.kind === "dish" && !editor.file && !editor.dish.imageMedia
      ? examples.get(editor.dish.example ?? "")
      : undefined;
  const formTitle =
    editor?.kind === "category"
      ? t(editor.index === undefined ? "Kategorie hinzufügen" : "Kategorie bearbeiten")
      : t(editor?.original ? "Gericht bearbeiten" : "Gericht hinzufügen");

  return (
    <section className={styles.manager} aria-labelledby="menu-manager-title">
      <header className={styles.heading}>
        <h1 id="menu-manager-title">{t("Menüverwaltung")}</h1>
        <div className={styles.actions}>
          <Link
            href={`/admin/collections/pages/${page.id}`}
            onNavigate={(event) => {
              if (!canDiscard()) event.preventDefault();
            }}
          >
            {t("Seiteneinstellungen")}
          </Link>
          <Link
            href="/redaktion/speisekarte"
            onNavigate={(event) => {
              if (!canDiscard()) event.preventDefault();
            }}
          >
            {t("Seite bearbeiten")}
          </Link>
          <button
            type="button"
            className={styles.primary}
            disabled={busy || dirty || page._status !== "draft"}
            onClick={() => void persist(() => categories, true)}
          >
            {t("Veröffentlichen")}
          </button>
        </div>
      </header>

      {status ? (
        <p className={styles.notice} role="status">
          {status}
        </p>
      ) : null}
      {error ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : null}

      <div className={styles.workspace}>
        <div className={styles.overview}>
          <section aria-labelledby="menu-categories-title" className={styles.panel}>
            <div className={styles.heading}>
              <h2 id="menu-categories-title">{t("Kategorien")}</h2>
              <button
                type="button"
                disabled={busy}
                onClick={() => open({ kind: "category", category: { label: "" } })}
              >
                {t("Kategorie hinzufügen")}
              </button>
            </div>
            {categories.length ? (
              <ul className={styles.categoryList}>
                {categories.map((category, index) => (
                  <li key={category.id ?? index}>
                    <span>{category.label}</span>
                    <button
                      type="button"
                      disabled={busy}
                      aria-label={t("{value} bearbeiten", category.label)}
                      onClick={() => open({ kind: "category", index, category })}
                    >
                      {t("Bearbeiten")}
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p>{t("Keine Kategorien vorhanden.")}</p>
            )}
          </section>

          <section aria-labelledby="menu-dishes-title" className={styles.panel}>
            <div className={styles.heading}>
              <h2 id="menu-dishes-title">{t("Gerichte")}</h2>
              <button
                type="button"
                disabled={busy || !categories.length}
                onClick={() =>
                  open({
                    kind: "dish",
                    categoryIndex: filter === "all" ? 0 : filter,
                    dish: { name: "" },
                  })
                }
              >
                {t("Gericht hinzufügen")}
              </button>
            </div>
            <label className={styles.filter}>
              {t("Kategorie")}
              <select
                value={filter}
                onChange={(event) =>
                  setFilter(event.target.value === "all" ? "all" : Number(event.target.value))
                }
              >
                <option value="all">{t("Alle Kategorien")}</option>
                {categories.map((category, index) => (
                  <option key={category.id ?? index} value={index}>
                    {category.label}
                  </option>
                ))}
              </select>
            </label>
            {visibleDishes.length ? (
              <ul className={styles.dishList}>
                {visibleDishes.map(({ dish, category, categoryIndex, index }) => (
                  <li key={dish.id ?? `${categoryIndex}:${index}`}>
                    <DishImage dish={dish} />
                    <div className={styles.dishInfo}>
                      <strong>{dish.name}</strong>
                      <span>
                        {category.label}
                        {dish.price ? ` · ${dish.price}` : null}
                      </span>
                    </div>
                    <button
                      type="button"
                      disabled={busy}
                      aria-label={t("{value} bearbeiten", dish.name)}
                      onClick={() =>
                        open({
                          kind: "dish",
                          original: { category: categoryIndex, index },
                          categoryIndex,
                          dish,
                        })
                      }
                    >
                      {t("Bearbeiten")}
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p>{t("Keine Gerichte in dieser Auswahl.")}</p>
            )}
          </section>
        </div>

        {editor ? (
          <form
            className={`${styles.panel} ${styles.form}`}
            onSubmit={submit}
            aria-labelledby="menu-form-title"
          >
            <h2 id="menu-form-title" tabIndex={-1} ref={formHeading}>
              {formTitle}
            </h2>
            <fieldset disabled={busy}>
              {editor.kind === "category" ? (
                <>
                  <label>
                    {t("Name der Kategorie")}
                    <input
                      required
                      value={editor.category.label}
                      onChange={(event) =>
                        edit({
                          ...editor,
                          category: { ...editor.category, label: event.target.value },
                        })
                      }
                    />
                  </label>
                  <label>
                    {t("Beschreibung")}
                    <textarea
                      rows={3}
                      value={editor.category.description ?? ""}
                      onChange={(event) =>
                        edit({
                          ...editor,
                          category: { ...editor.category, description: event.target.value },
                        })
                      }
                    />
                  </label>
                </>
              ) : (
                <>
                  <label>
                    {t("Kategorie")}
                    <select
                      value={editor.categoryIndex}
                      onChange={(event) =>
                        edit({ ...editor, categoryIndex: Number(event.target.value) })
                      }
                    >
                      {categories.map((category, index) => (
                        <option key={category.id ?? index} value={index}>
                          {category.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    {t("Name des Gerichts")}
                    <input
                      required
                      value={editor.dish.name}
                      onChange={(event) =>
                        edit({ ...editor, dish: { ...editor.dish, name: event.target.value } })
                      }
                    />
                  </label>
                  <label>
                    {t("Beschreibung")}
                    <textarea
                      rows={3}
                      value={editor.dish.description ?? ""}
                      onChange={(event) =>
                        edit({
                          ...editor,
                          dish: { ...editor.dish, description: event.target.value },
                        })
                      }
                    />
                  </label>
                  <div className={styles.twoFields}>
                    <label>
                      {t("Preis")}
                      <input
                        value={editor.dish.price ?? ""}
                        onChange={(event) =>
                          edit({ ...editor, dish: { ...editor.dish, price: event.target.value } })
                        }
                      />
                    </label>
                    <label>
                      {t("Kurzbezeichnung")}
                      <input
                        value={editor.dish.tag ?? ""}
                        onChange={(event) =>
                          edit({ ...editor, dish: { ...editor.dish, tag: event.target.value } })
                        }
                      />
                    </label>
                  </div>
                  <label>
                    {t("Beispielbild und Kurzvideo")}
                    <select
                      value={editor.dish.example ?? ""}
                      onChange={(event) =>
                        edit({
                          ...editor,
                          file: undefined,
                          dish: {
                            ...editor.dish,
                            example: (event.target.value as MenuDishData["example"]) || null,
                            imageMedia: null,
                          },
                        })
                      }
                    >
                      <option value="">{t("Ohne Bild und Kurzvideo")}</option>
                      {cafeMenu.items.map(({ id, name }) => (
                        <option key={id} value={id}>
                          {name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    {t("Neues Bild (JPEG, PNG oder WebP, max. 8 MB)")}
                    <input
                      ref={photoInput}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={(event) => edit({ ...editor, file: event.target.files?.[0] })}
                    />
                  </label>
                  {editor.file ? (
                    <button type="button" onClick={() => edit({ ...editor, file: undefined })}>
                      {t("Neue Bildauswahl verwerfen")}
                    </button>
                  ) : editor.dish.imageMedia ? (
                    <button
                      type="button"
                      onClick={() =>
                        edit({ ...editor, dish: { ...editor.dish, imageMedia: null } })
                      }
                    >
                      {t(editor.dish.example ? "Originalbild verwenden" : "Bild entfernen")}
                    </button>
                  ) : null}
                  {selectedExample ? (
                    <video
                      className={styles.previewImage}
                      controls
                      muted
                      playsInline
                      preload="none"
                      poster={selectedExample.imageMobile}
                      src={selectedExample.video}
                      aria-label={t("Beispielbild und Kurzvideo")}
                    />
                  ) : (
                    <DishImage
                      dish={editor.dish}
                      fileURL={editor.file ? fileURL : undefined}
                      large
                    />
                  )}
                </>
              )}
              <div className={styles.actions}>
                <button type="submit" className={styles.primary}>
                  {t(
                    editor.kind === "category"
                      ? "Kategorie als Entwurf speichern"
                      : "Gericht als Entwurf speichern"
                  )}
                </button>
                <button type="button" onClick={() => open(null)}>
                  {t("Abbrechen")}
                </button>
                {(editor.kind === "category" ? editor.index !== undefined : editor.original) ? (
                  <button type="button" className={styles.remove} onClick={remove}>
                    {t(editor.kind === "category" ? "Kategorie entfernen" : "Gericht entfernen")}
                  </button>
                ) : null}
              </div>
            </fieldset>
          </form>
        ) : (
          <aside className={styles.panel}>
            <p>{t("Wählen Sie ein Gericht aus oder fügen Sie ein neues hinzu.")}</p>
          </aside>
        )}
      </div>
    </section>
  );
}
