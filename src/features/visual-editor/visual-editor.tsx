"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { adminTranslator } from "@/cms/admin-copy";
import type { AdminLanguage } from "@/cms/admin-language";
import { toEditorialPage } from "@/cms/map-editorial-page";
import { toMenuPage } from "@/cms/map-menu-page";
import type { Media, Page } from "@/cms/payload-types";
import { contactBandDefaults } from "@/components/ui/contact-band";
import { menuPageSlug } from "@/content/cafe-menu";
import { galleryImages } from "@/content/gallery";
import { EditorialPage, type EditorialEditTarget } from "@/features/editorial-page";
import { MenuPageView, type MenuEditTarget } from "@/features/menu/menu-page-view";
import { payloadDocument, relationID, uploadEditorImage } from "./editor-document";
import { EditorToolbar } from "./editor-toolbar";
import { isMenuEditTarget, menuEditLabel, MenuEditorFields } from "./menu-editor-fields";
import styles from "./visual-editor.module.css";

type Fact = NonNullable<Page["facts"]>[number];
type Section = NonNullable<Page["sections"]>[number];
type EditorTarget = EditorialEditTarget | MenuEditTarget;

export function VisualEditor({
  initialPage,
  language,
}: {
  initialPage: Page;
  language: AdminLanguage;
}) {
  const t = adminTranslator(language);
  const [document, setDocument] = useState(initialPage);
  const [target, setTarget] = useState<EditorTarget | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [openedBy, setOpenedBy] = useState<HTMLButtonElement | null>(null);
  const panelTitle = useRef<HTMLHeadingElement>(null);
  const isMenu = document.slug === menuPageSlug;
  const menuTarget = isMenuEditTarget(target) ? target : null;
  const sections = document.sections ?? [];
  const facts = document.facts ?? [];
  const bulletsEditor = typeof target === "string" && target.startsWith("bullets:");
  const sectionIndex =
    typeof target === "number"
      ? target
      : bulletsEditor
        ? Number(target.slice("bullets:".length))
        : undefined;
  const section = sectionIndex === undefined ? undefined : sections[sectionIndex];
  const bullets = section?.bullets ?? [];
  const hero = target === "hero";
  const alt = (hero ? document.heroAlt : section?.imageAlt) ?? "";
  const media = hero ? document.heroMedia : section?.imageMedia;
  const image = hero ? document.heroImage : section?.image;

  useEffect(() => {
    if (target !== null) panelTitle.current?.focus();
  }, [target]);

  function edit(update: Partial<Page>) {
    setDocument((previous) => ({ ...previous, ...update }));
    setDirty(true);
    setError("");
    setStatus("");
  }

  function editSection(update: Partial<Section>) {
    edit({
      sections: sections.map((entry, index) =>
        index === sectionIndex ? { ...entry, ...update } : entry
      ),
    });
  }

  function editFact(index: number, update: Partial<Fact>) {
    edit({
      facts: facts.map((fact, position) => (position === index ? { ...fact, ...update } : fact)),
    });
  }

  function selectImage(url: string) {
    const existing = galleryImages.find(({ src }) => src === url);
    if (hero && existing) {
      edit({
        heroImage: existing.src as Page["heroImage"],
        heroMedia: null,
        heroAlt: existing.alt,
      });
    } else if (section) {
      editSection({
        image: (existing?.src as Section["image"]) ?? null,
        imageMedia: null,
        imageAlt: existing?.alt ?? "",
      });
    }
    setFile(null);
  }

  async function uploadImage(altText: string, receive: (result: Media) => void) {
    if (!file || busy) return;
    if (!altText.trim()) {
      setError(t("Geben Sie zuerst einen Alternativtext für das neue Bild ein."));
      return;
    }

    setBusy(true);
    setError("");
    setStatus("");
    try {
      const result = await uploadEditorImage(
        file,
        altText.trim(),
        t("Der Upload ist fehlgeschlagen.")
      );
      receive(result);
      setFile(null);
      setStatus(t("Bild geladen. Speichern Sie die Seite, um es zu übernehmen."));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : t("Der Upload ist fehlgeschlagen."));
    } finally {
      setBusy(false);
    }
  }

  async function save(publish: boolean) {
    if (busy) return;
    setBusy(true);
    setError("");
    setStatus("");

    try {
      const response = await fetch(`/api/pages/${document.id}?depth=1&draft=${!publish}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", "X-Editor-Version": document.updatedAt },
        body: JSON.stringify({
          title: document.title,
          eyebrow: document.eyebrow,
          lead: document.lead,
          heroImage: document.heroImage,
          heroMedia: relationID(document.heroMedia),
          heroAlt: document.heroAlt,
          ctaTitle: document.ctaTitle,
          ctaText: document.ctaText,
          menu:
            isMenu && document.menu
              ? {
                  ...document.menu,
                  categories: document.menu.categories?.map((category) => ({
                    ...category,
                    dishes: category.dishes?.map((dish) => ({
                      ...dish,
                      imageMedia: relationID(dish.imageMedia),
                    })),
                  })),
                }
              : undefined,
          facts: document.facts,
          sections: document.sections?.map((entry) => ({
            ...entry,
            imageMedia: relationID(entry.imageMedia),
          })),
          _status: publish ? "published" : "draft",
        }),
      });
      const saved = await payloadDocument<Page>(
        response,
        t("Die Änderung konnte nicht gespeichert werden.")
      );
      setDocument(saved);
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

  function closePanel() {
    setTarget(null);
    setFile(null);
    openedBy?.focus();
  }

  function navigatePanel(block: EditorTarget) {
    setTarget(block);
    setFile(null);
  }

  function openPanel(block: EditorTarget, event: MouseEvent<HTMLButtonElement>) {
    setOpenedBy(event.currentTarget);
    navigatePanel(block);
  }

  function editControl(block: EditorTarget) {
    const isDish = typeof block === "string" && block.startsWith("menu-dish:");
    const inline = block === "facts" || (typeof block === "string" && block.startsWith("bullets:"));
    const classes =
      block === "menu-categories"
        ? styles.menuCategories
        : `${styles.editRegion}${inline ? ` ${styles.inlineRegion}` : ""}`;

    let label: string;
    if (isMenuEditTarget(block)) {
      const [, category, dish] = block.split(":");
      const name = document.menu?.categories?.[Number(category)]?.dishes?.[Number(dish)]?.name;
      label = name ? t("{value} bearbeiten", name) : t(menuEditLabel(block, true));
    } else if (typeof block === "number") {
      label = t("Abschnitt {value} bearbeiten", block + 1);
    } else {
      switch (block) {
        case "hero":
          label = t("Titelbereich bearbeiten");
          break;
        case "facts":
          label = t("Eckdaten bearbeiten");
          break;
        case "contact":
          label = t("Kontaktbereich bearbeiten");
          break;
        default:
          label = t("Aufzählung bearbeiten");
      }
    }

    return (
      <button
        lang={language}
        type="button"
        aria-pressed={target === block}
        aria-label={isDish ? label : undefined}
        className={classes}
        disabled={busy}
        onClick={(event) => openPanel(block, event)}
      >
        <span>{isDish ? t("Gericht bearbeiten") : label}</span>
      </button>
    );
  }

  return (
    <div
      lang={language}
      className={isMenu ? `${styles.editor} ${styles.menuEditor}` : styles.editor}
    >
      <EditorToolbar
        t={t}
        title={t("Seite bearbeiten")}
        adminHref={`/admin/collections/pages/${document.id}`}
        publicHref={`/${document.slug}`}
        dirty={dirty}
        busy={busy}
        isDraft={document._status === "draft"}
        status={status}
        error={error}
        onSave={(publish) => void save(publish)}
      />

      <div lang="de">
        {isMenu ? (
          <MenuPageView
            menu={toMenuPage(document)}
            editControl={editControl}
            contactEditControl={editControl("contact")}
          />
        ) : (
          <EditorialPage page={toEditorialPage(document)} editControl={editControl} />
        )}
      </div>

      {target !== null ? (
        <aside
          className={styles.panel}
          aria-labelledby="visual-editor-panel"
          onKeyDown={(event) => {
            if (event.key === "Escape" && !busy) closePanel();
          }}
        >
          <div className={styles.panelHeader}>
            <h2 tabIndex={-1} ref={panelTitle} id="visual-editor-panel">
              {menuTarget
                ? t(menuEditLabel(menuTarget))
                : hero
                  ? t("Titelbereich")
                  : target === "facts"
                    ? t("Eckdaten")
                    : bulletsEditor
                      ? t("Aufzählung")
                      : target === "contact"
                        ? t("Kontaktbereich")
                        : t("Inhaltsabschnitt")}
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
          {menuTarget ? (
            <fieldset disabled={busy} className={styles.fields}>
              <MenuEditorFields
                t={t}
                target={menuTarget}
                page={document}
                edit={edit}
                navigate={navigatePanel}
                file={file}
                setFile={setFile}
                upload={(alt, receive) => void uploadImage(alt, receive)}
              />
            </fieldset>
          ) : target === "facts" ? (
            <fieldset disabled={busy} className={styles.fields}>
              {facts.map((fact, index) => (
                <fieldset className={styles.listEntry} key={fact.id ?? index}>
                  <legend>{t("Angabe {value}", index + 1)}</legend>
                  <label>
                    {t("Bezeichnung")}
                    <input
                      value={fact.label ?? ""}
                      onChange={(event) => editFact(index, { label: event.target.value })}
                    />
                  </label>
                  <label>
                    {t("Wert")}
                    <input
                      value={fact.value ?? ""}
                      onChange={(event) => editFact(index, { value: event.target.value })}
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      edit({ facts: facts.filter((_, position) => position !== index) })
                    }
                  >
                    {t("Angabe entfernen")}
                  </button>
                </fieldset>
              ))}
              <button
                type="button"
                onClick={() => edit({ facts: [...facts, { label: "", value: "" }] })}
              >
                {t("Angabe hinzufügen")}
              </button>
            </fieldset>
          ) : bulletsEditor ? (
            <fieldset disabled={busy} className={styles.fields}>
              {bullets.map((bullet, index) => (
                <div className={styles.listEntry} key={bullet.id ?? index}>
                  <label>
                    {t("Punkt {value}", index + 1)}
                    <input
                      value={bullet.text ?? ""}
                      onChange={(event) =>
                        editSection({
                          bullets: bullets.map((item, position) =>
                            position === index ? { ...item, text: event.target.value } : item
                          ),
                        })
                      }
                    />
                  </label>
                  <button
                    type="button"
                    aria-label={t("Punkt entfernen ({value})", index + 1)}
                    onClick={() =>
                      editSection({ bullets: bullets.filter((_, position) => position !== index) })
                    }
                  >
                    {t("Punkt entfernen")}
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => editSection({ bullets: [...bullets, { text: "" }] })}
              >
                {t("Punkt hinzufügen")}
              </button>
            </fieldset>
          ) : target === "contact" ? (
            <fieldset disabled={busy} className={styles.fields}>
              <label>
                {t("Überschrift")}
                <input
                  value={document.ctaTitle ?? ""}
                  placeholder={contactBandDefaults.title}
                  onChange={(event) => edit({ ctaTitle: event.target.value })}
                />
              </label>
              <label>
                {t("Text")}
                <textarea
                  rows={4}
                  value={document.ctaText ?? ""}
                  placeholder={contactBandDefaults.text}
                  onChange={(event) => edit({ ctaText: event.target.value })}
                />
              </label>
            </fieldset>
          ) : (
            <fieldset disabled={busy} className={styles.fields}>
              <label>
                {t("Überzeile")}
                <input
                  value={(hero ? document.eyebrow : section?.eyebrow) ?? ""}
                  onChange={(event) =>
                    hero
                      ? edit({ eyebrow: event.target.value })
                      : editSection({ eyebrow: event.target.value })
                  }
                />
              </label>
              <label>
                {t("Überschrift")}
                <input
                  value={(hero ? document.title : section?.title) ?? ""}
                  onChange={(event) =>
                    hero
                      ? edit({ title: event.target.value })
                      : editSection({ title: event.target.value })
                  }
                />
              </label>
              {hero ? (
                <label>
                  {t("Einleitung")}
                  <textarea
                    rows={4}
                    value={document.lead ?? ""}
                    onChange={(event) => edit({ lead: event.target.value })}
                  />
                </label>
              ) : (
                (section?.body ?? []).map((paragraph, index) => (
                  <label key={paragraph.id ?? index}>
                    {t("Absatz {value}", index + 1)}
                    <textarea
                      rows={4}
                      value={paragraph.text ?? ""}
                      onChange={(event) => {
                        editSection({
                          body: (section?.body ?? []).map((item, position) =>
                            position === index ? { ...item, text: event.target.value } : item
                          ),
                        });
                      }}
                    />
                  </label>
                ))
              )}
              {section && (section.body ?? []).length === 0 ? (
                <button type="button" onClick={() => editSection({ body: [{ text: "" }] })}>
                  {t("Absatz hinzufügen")}
                </button>
              ) : null}
              {typeof target === "number" ? (
                <button type="button" onClick={() => setTarget(`bullets:${target}`)}>
                  {t("Aufzählung bearbeiten")}
                </button>
              ) : null}
              <label>
                {t("Bild")}
                <select
                  value={media ? "upload" : (image ?? "")}
                  onChange={(event) => selectImage(event.target.value)}
                >
                  {media ? (
                    <option value="upload" disabled>
                      {t("Hochgeladenes Bild")}
                    </option>
                  ) : null}
                  {hero && !image && !media ? (
                    <option value="" disabled>
                      {t("Bild auswählen")}
                    </option>
                  ) : null}
                  {!hero ? <option value="">{t("Ohne Bild")}</option> : null}
                  {galleryImages.map(({ src, caption }) => (
                    <option key={src} value={src}>
                      {caption}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t("Alternativtext")}
                <input
                  value={alt}
                  maxLength={250}
                  onChange={(event) =>
                    hero
                      ? edit({ heroAlt: event.target.value })
                      : editSection({ imageAlt: event.target.value })
                  }
                />
              </label>
              <label>
                {t("Neues Bild (JPEG, PNG oder WebP, max. 8 MB)")}
                <input
                  key={`${target}-${media ? relationID(media) : image}`}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(event) => setFile(event.target.files?.[0] ?? null)}
                />
              </label>
              <button
                type="button"
                disabled={!file || busy}
                onClick={() =>
                  void uploadImage(alt, (media) => {
                    if (hero) edit({ heroMedia: media });
                    else editSection({ imageMedia: media });
                  })
                }
              >
                {t("Bild hochladen")}
              </button>
            </fieldset>
          )}
        </aside>
      ) : null}
    </div>
  );
}
