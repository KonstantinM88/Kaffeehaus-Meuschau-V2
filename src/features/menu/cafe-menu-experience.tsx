"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { MenuPageContent, MenuPageItem } from "@/cms/map-menu-page";
import { EditorialImage } from "@/components/ui/editorial-image";
import type { MenuEditControls } from "./menu-page-view";

interface MenuMediaProps {
  item: MenuPageItem;
  isPlaying: boolean;
  onToggle: () => void;
}

function MenuMedia({ item, isPlaying, onToggle }: MenuMediaProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isPlaying) return;

    void video.play().catch(() => undefined);

    return () => {
      video.pause();
    };
  }, [isPlaying]);

  const { example, image } = item;
  if (!example && !image) return null;

  return (
    <div className="cafe-menu-card__media">
      {image ? (
        <EditorialImage
          responsive={image}
          alt={item.alt ?? `Beispielabbildung: ${item.name}`}
          sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 35vw"
        />
      ) : isPlaying ? (
        <video
          ref={videoRef}
          src={example?.video}
          poster={example?.imageDesktop}
          muted
          loop
          playsInline
          preload="none"
        />
      ) : (
        <picture>
          <source media="(max-width: 760px)" srcSet={example?.imageMobile} />
          <img
            src={example?.imageDesktop}
            alt={`Beispielabbildung: ${item.name}`}
            width="1024"
            height="1024"
            loading="lazy"
            decoding="async"
          />
        </picture>
      )}
      <span className="cafe-menu-card__image-note">Beispielabbildung</span>
      {example ? (
        <button
          className={`cafe-menu-card__video${isPlaying ? " is-playing" : ""}`}
          type="button"
          aria-label={
            isPlaying ? `Video zu ${item.name} anhalten` : `Video zu ${item.name} ansehen`
          }
          aria-pressed={isPlaying}
          onClick={onToggle}
        >
          <span aria-hidden="true" />
          {isPlaying ? "Video anhalten" : "Kurzvideo ansehen"}
        </button>
      ) : null}
    </div>
  );
}

export function CafeMenuExperience({
  menu,
  editControl,
}: {
  menu: MenuPageContent;
  editControl?: MenuEditControls;
}) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const filters = useMemo(
    () => [
      { id: "all", label: "Alle", description: "Die gesamte vorläufige Wochenendkarte." },
      ...menu.categories,
    ],
    [menu.categories]
  );
  const activeFilter = filters.find((filter) => filter.id === activeCategory) ?? filters[0];
  const visibleItems =
    activeFilter.id === "all"
      ? menu.items
      : menu.items.filter((item) => item.categoryId === activeFilter.id);

  function selectCategory(id: string) {
    setActiveCategory(id);
    setActiveVideoId(null);
  }

  return (
    <section className="cafe-menu-section section-pad" id="cafe-menu">
      <div className="shell">
        <div className="cafe-menu-section__heading">
          {editControl?.("menu-intro")}
          <div>
            <span className="eyebrow">{menu.introEyebrow}</span>
            <h2>{menu.introTitle}</h2>
          </div>
          <div>
            <p>{menu.introText}</p>
            {menu.priceNote ? <small>{menu.priceNote}</small> : null}
          </div>
        </div>

        {editControl?.("menu-categories")}
        <div className="cafe-menu-filters" role="tablist" aria-label="Menükategorien">
          {filters.map((filter) => (
            <button
              id={`menu-tab-${filter.id}`}
              key={filter.id}
              type="button"
              role="tab"
              aria-controls="menu-panel"
              aria-selected={activeFilter.id === filter.id}
              onClick={() => selectCategory(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div
          id="menu-panel"
          className="cafe-menu-panel"
          role="tabpanel"
          aria-labelledby={`menu-tab-${activeFilter.id}`}
        >
          <p className="cafe-menu-panel__description">{activeFilter.description}</p>
          <div className="cafe-menu-grid">
            {visibleItems.map((item, index) => {
              const isPlaying = activeVideoId === item.id;
              return (
                <article
                  className={`cafe-menu-card${index === 0 ? " cafe-menu-card--feature" : ""}`}
                  key={item.id}
                >
                  <MenuMedia
                    item={item}
                    isPlaying={isPlaying}
                    onToggle={() =>
                      setActiveVideoId((current) => (current === item.id ? null : item.id))
                    }
                  />
                  <div className="cafe-menu-card__body">
                    {editControl?.(`menu-dish:${item.categoryIndex}:${item.dishIndex}`)}
                    <span>{item.tag}</span>
                    <div className="cafe-menu-card__title-row">
                      <h3>{item.name}</h3>
                      {item.price ? <strong>{item.price}</strong> : null}
                    </div>
                    <p>{item.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
