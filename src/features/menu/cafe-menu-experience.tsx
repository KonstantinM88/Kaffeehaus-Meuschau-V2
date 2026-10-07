"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { CafeMenu } from "@/content/types";

interface MenuMediaProps {
  item: CafeMenu["items"][number];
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

  return (
    <div className="cafe-menu-card__media">
      {isPlaying ? (
        <video
          ref={videoRef}
          src={item.video}
          poster={item.imageDesktop}
          muted
          loop
          playsInline
          preload="none"
        />
      ) : (
        <picture>
          <source media="(max-width: 760px)" srcSet={item.imageMobile} />
          <img
            src={item.imageDesktop}
            alt={`Beispielabbildung: ${item.name}`}
            width="1024"
            height="1024"
            loading="lazy"
            decoding="async"
          />
        </picture>
      )}
      <span className="cafe-menu-card__image-note">Beispielabbildung</span>
      <button
        className={`cafe-menu-card__video${isPlaying ? " is-playing" : ""}`}
        type="button"
        aria-label={isPlaying ? `Video zu ${item.name} anhalten` : `Video zu ${item.name} ansehen`}
        aria-pressed={isPlaying}
        onClick={onToggle}
      >
        <span aria-hidden="true" />
        {isPlaying ? "Video anhalten" : "Kurzvideo ansehen"}
      </button>
    </div>
  );
}

export function CafeMenuExperience({ menu }: { menu: CafeMenu }) {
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
    activeCategory === "all"
      ? menu.items
      : menu.items.filter((item) => item.categoryId === activeCategory);

  function selectCategory(id: string) {
    setActiveCategory(id);
    setActiveVideoId(null);
  }

  return (
    <section className="cafe-menu-section section-pad" id="cafe-menu">
      <div className="shell">
        <div className="cafe-menu-section__heading">
          <div>
            <span className="eyebrow">Kleine Wochenendkarte</span>
            <h2>Herzhaft, unkompliziert und gemeinsam genossen.</h2>
          </div>
          <div>
            <p>
              Die erste Auswahl verbindet Frühstücksklassiker mit warmen Kleinigkeiten. Kaffee,
              Kuchen und wechselnde süße Angebote ergänzen die Karte tagesaktuell.
            </p>
            <small>{menu.priceNote}</small>
          </div>
        </div>

        <div className="cafe-menu-filters" role="tablist" aria-label="Menükategorien">
          {filters.map((filter) => (
            <button
              id={`menu-tab-${filter.id}`}
              key={filter.id}
              type="button"
              role="tab"
              aria-controls="menu-panel"
              aria-selected={activeCategory === filter.id}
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
                    <span>{item.tag}</span>
                    <div className="cafe-menu-card__title-row">
                      <h3>{item.name}</h3>
                      <strong>{item.price}</strong>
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
