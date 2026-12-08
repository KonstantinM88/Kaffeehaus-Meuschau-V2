import type { AdminTranslator } from "@/cms/admin-copy";
import type { MenuCategoryData, MenuData, MenuDishData } from "@/cms/map-menu-page";
import type { Media, Page } from "@/cms/payload-types";
import { cafeMenu } from "@/content/cafe-menu";
import type { MenuEditTarget } from "@/features/menu/menu-page-view";
import styles from "./visual-editor.module.css";

export function isMenuEditTarget(value: unknown): value is MenuEditTarget {
  return typeof value === "string" && value.startsWith("menu-");
}

export function menuEditLabel(target: MenuEditTarget, action = false) {
  switch (target) {
    case "menu-hero":
      return action ? "Titelbereich bearbeiten" : "Titelbereich";
    case "menu-intro":
      return action ? "Einleitung zur Karte bearbeiten" : "Einleitung zur Karte";
    case "menu-categories":
      return action ? "Kategorien und Gerichte bearbeiten" : "Kategorien und Gerichte";
    case "menu-buffet":
      return action ? "Verpflegung bearbeiten" : "Verpflegung";
    default:
      return action ? "Gericht bearbeiten" : "Gericht";
  }
}

interface MenuFieldsProps {
  t: AdminTranslator;
  target: MenuEditTarget;
  page: Page;
  edit: (update: Partial<Page>) => void;
  navigate: (target: MenuEditTarget) => void;
  file: File | null;
  setFile: (file: File | null) => void;
  upload: (alt: string, receive: (media: Media) => void) => void;
}

function TextField({
  label,
  value,
  change,
  multiline,
}: {
  label: string;
  value?: string | null;
  change: (value: string) => void;
  multiline?: boolean;
}) {
  return (
    <label>
      {label}
      {multiline ? (
        <textarea rows={3} value={value ?? ""} onChange={(e) => change(e.target.value)} />
      ) : (
        <input value={value ?? ""} onChange={(e) => change(e.target.value)} />
      )}
    </label>
  );
}

function ImageUpload({
  t,
  file,
  setFile,
  upload,
}: {
  t: AdminTranslator;
  file: File | null;
  setFile: MenuFieldsProps["setFile"];
  upload: () => void;
}) {
  return (
    <>
      <label>
        {t("Neues Bild (JPEG, PNG oder WebP, max. 8 MB)")}
        <input
          key={file ? "selected" : "empty"}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />
      </label>
      {file ? <span>{file.name}</span> : null}
      <button type="button" disabled={!file} onClick={upload}>
        {t("Bild hochladen")}
      </button>
    </>
  );
}

export function MenuEditorFields({
  t,
  target,
  page,
  edit,
  navigate,
  file,
  setFile,
  upload,
}: MenuFieldsProps) {
  const menu = page.menu ?? {};
  const categories = menu.categories ?? [];
  const formats = menu.buffetFormats ?? [];
  const updateMenu = (update: Partial<MenuData>) => edit({ menu: { ...menu, ...update } });
  const updateCategory = (index: number, update: Partial<MenuCategoryData>) => {
    updateMenu({
      categories: categories.map((item, position) =>
        position === index ? { ...item, ...update } : item
      ),
    });
  };

  if (target === "menu-hero") {
    return (
      <>
        <TextField
          label={t("Überzeile")}
          value={page.eyebrow}
          change={(eyebrow) => edit({ eyebrow })}
        />
        <TextField
          label={t("Überschrift")}
          value={page.title}
          change={(title) => edit({ title })}
        />
        <TextField
          label={t("Titelzusatz")}
          value={menu.accent}
          change={(accent) => updateMenu({ accent })}
        />
        <TextField
          label={t("Einleitung")}
          value={page.lead}
          change={(lead) => edit({ lead })}
          multiline
        />
        <TextField
          label={t("Hinweis")}
          value={menu.heroNote}
          change={(heroNote) => updateMenu({ heroNote })}
          multiline
        />
        <TextField
          label={t("Bildunterschrift")}
          value={menu.heroCaption}
          change={(heroCaption) => updateMenu({ heroCaption })}
        />
        <TextField
          label={t("Alternativtext")}
          value={page.heroAlt}
          change={(heroAlt) => edit({ heroAlt })}
        />
        {page.heroMedia ? (
          <button type="button" onClick={() => edit({ heroMedia: null })}>
            {t("Beispielbild wiederherstellen")}
          </button>
        ) : null}
        <ImageUpload
          t={t}
          file={file}
          setFile={setFile}
          upload={() => upload(page.heroAlt, (heroMedia) => edit({ heroMedia }))}
        />
      </>
    );
  }

  if (target === "menu-intro") {
    return (
      <>
        <TextField
          label={t("Überzeile")}
          value={menu.introEyebrow}
          change={(introEyebrow) => updateMenu({ introEyebrow })}
        />
        <TextField
          label={t("Überschrift")}
          value={menu.introTitle}
          change={(introTitle) => updateMenu({ introTitle })}
        />
        <TextField
          label={t("Einleitung")}
          value={menu.introText}
          change={(introText) => updateMenu({ introText })}
          multiline
        />
        <TextField
          label={t("Hinweis zu Gerichten und Preisen")}
          value={menu.priceNote}
          change={(priceNote) => updateMenu({ priceNote })}
          multiline
        />
      </>
    );
  }

  if (target === "menu-categories") {
    return (
      <>
        {categories.map((category, index) => (
          <fieldset className={styles.listEntry} key={category.id ?? index}>
            <legend>{category.label || t("Neue Kategorie")}</legend>
            <TextField
              label={t("Name der Kategorie")}
              value={category.label}
              change={(label) => updateCategory(index, { label })}
            />
            <TextField
              label={t("Beschreibung")}
              value={category.description}
              change={(description) => updateCategory(index, { description })}
              multiline
            />
            {(category.dishes ?? []).map((dish, dishIndex) => (
              <button
                key={dish.id ?? dishIndex}
                type="button"
                onClick={() => navigate(`menu-dish:${index}:${dishIndex}`)}
              >
                {t("{value} bearbeiten", dish.name || t("Neues Gericht"))}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                const dishes = category.dishes ?? [];
                updateCategory(index, { dishes: [...dishes, { name: "" }] });
                navigate(`menu-dish:${index}:${dishes.length}`);
              }}
            >
              {t("Gericht hinzufügen")}
            </button>
            <button
              type="button"
              onClick={() => {
                if (
                  !category.dishes?.length ||
                  window.confirm(t("Kategorie und alle enthaltenen Gerichte entfernen?"))
                ) {
                  updateMenu({
                    categories: categories.filter((_, position) => position !== index),
                  });
                }
              }}
            >
              {t("Kategorie entfernen")}
            </button>
          </fieldset>
        ))}
        <button
          type="button"
          onClick={() => updateMenu({ categories: [...categories, { label: "", dishes: [] }] })}
        >
          {t("Kategorie hinzufügen")}
        </button>
      </>
    );
  }

  if (target === "menu-buffet") {
    function updateFormat(index: number, update: Partial<(typeof formats)[number]>) {
      updateMenu({
        buffetFormats: formats.map((format, position) =>
          position === index ? { ...format, ...update } : format
        ),
      });
    }

    return (
      <>
        <TextField
          label={t("Überzeile")}
          value={menu.buffetEyebrow}
          change={(buffetEyebrow) => updateMenu({ buffetEyebrow })}
        />
        <TextField
          label={t("Überschrift")}
          value={menu.buffetTitle}
          change={(buffetTitle) => updateMenu({ buffetTitle })}
        />
        <TextField
          label={t("Einleitung")}
          value={menu.buffetText}
          change={(buffetText) => updateMenu({ buffetText })}
          multiline
        />
        {formats.map((format, index) => (
          <fieldset className={styles.listEntry} key={index}>
            <legend>{t("Angebot {value}", index + 1)}</legend>
            <TextField
              label={t("Titel")}
              value={format.title}
              change={(title) => updateFormat(index, { title })}
            />
            <TextField
              label={t("Beschreibung")}
              value={format.text}
              change={(text) => updateFormat(index, { text })}
              multiline
            />
            <button
              type="button"
              onClick={() =>
                updateMenu({ buffetFormats: formats.filter((_, position) => position !== index) })
              }
            >
              {t("Angebot entfernen")}
            </button>
          </fieldset>
        ))}
        <button
          type="button"
          onClick={() => updateMenu({ buffetFormats: [...formats, { title: "" }] })}
        >
          {t("Angebot hinzufügen")}
        </button>
      </>
    );
  }

  const [, categoryIndex, dishIndex] = target.split(":").map(Number);
  const dishes = categories[categoryIndex]?.dishes ?? [];
  const dish = dishes[dishIndex];
  if (!dish) return null;

  const updateDish = (update: Partial<MenuDishData>) =>
    updateCategory(categoryIndex, {
      dishes: dishes.map((entry, index) => (index === dishIndex ? { ...entry, ...update } : entry)),
    });

  return (
    <>
      <TextField
        label={t("Name des Gerichts")}
        value={dish.name}
        change={(name) => updateDish({ name })}
      />
      <TextField
        label={t("Beschreibung")}
        value={dish.description}
        change={(description) => updateDish({ description })}
        multiline
      />
      <TextField label={t("Preis")} value={dish.price} change={(price) => updateDish({ price })} />
      <TextField
        label={t("Kurzbezeichnung")}
        value={dish.tag}
        change={(tag) => updateDish({ tag })}
      />
      <label>
        {t("Beispielbild und Kurzvideo")}
        <select
          value={dish.imageMedia ? "upload" : (dish.example ?? "")}
          onChange={(e) =>
            updateDish({
              example: (e.target.value as MenuDishData["example"]) || null,
              imageMedia: null,
            })
          }
        >
          {dish.imageMedia ? (
            <option value="upload" disabled>
              {t("Hochgeladenes Bild")}
            </option>
          ) : null}
          <option value="">{t("Ohne Bild und Kurzvideo")}</option>
          {cafeMenu.items.map(({ id, name }) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <ImageUpload
        t={t}
        file={file}
        setFile={setFile}
        upload={() =>
          upload(
            dish.name ? `Beispielabbildung: ${dish.name}` : "Beispielabbildung des Gerichts",
            (imageMedia) => updateDish({ imageMedia })
          )
        }
      />
      <button type="button" onClick={() => navigate("menu-categories")}>
        {t("Zurück zu den Kategorien")}
      </button>
      <button
        type="button"
        onClick={() => {
          updateCategory(categoryIndex, {
            dishes: dishes.filter((_, position) => position !== dishIndex),
          });
          navigate("menu-categories");
        }}
      >
        {t("Gericht entfernen")}
      </button>
    </>
  );
}
