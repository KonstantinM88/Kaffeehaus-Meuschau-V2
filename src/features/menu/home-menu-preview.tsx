"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "@/components/ui/icons";
import type { CafeMenuItem } from "@/content/types";

interface PreviewMediaProps {
  item: CafeMenuItem;
  isPlaying: boolean;
  onToggle: () => void;
}

function PreviewMedia({ item, isPlaying, onToggle }: PreviewMediaProps) {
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
    <button
      className={`home-menu-preview__media${isPlaying ? " is-playing" : ""}`}
      type="button"
      aria-label={isPlaying ? `Video zu ${item.name} anhalten` : `Video zu ${item.name} ansehen`}
      aria-pressed={isPlaying}
      onClick={onToggle}
    >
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
      <span className="home-menu-preview__image-note">Beispielabbildung</span>
      <span className="home-menu-preview__video-action">
        <span aria-hidden="true" />
        {isPlaying ? "Video anhalten" : "Kurzvideo ansehen"}
      </span>
    </button>
  );
}

export function HomeMenuPreview({ items }: { items: CafeMenuItem[] }) {
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  return (
    <section className="home-menu-preview section-pad" aria-labelledby="home-menu-heading">
      <div className="shell">
        <div className="home-menu-preview__heading">
          <div>
            <span className="eyebrow">Ein Vorgeschmack aufs Wochenende</span>
            <h2 id="home-menu-heading">
              Kleine Gerichte.
              <br />
              <em>Gemeinsam genießen.</em>
            </h2>
          </div>
          <div className="home-menu-preview__intro">
            <span>Vorläufige Auswahl</span>
            <p>
              Herzhaftes für das Wochenendcafé und eine erste Idee davon, wie Genuss im Kaffeehaus
              aussehen kann. Kaffeepausen, Empfang und Buffets planen wir passend zum Anlass.
            </p>
            <Link className="text-link" href="/speisekarte">
              Zur Speisekarte <ArrowUpRight />
            </Link>
          </div>
        </div>

        <div className="home-menu-preview__grid">
          {items.map((item, index) => {
            const isPlaying = activeVideoId === item.id;

            return (
              <article
                className={`home-menu-preview__card${index === 0 ? " is-featured" : ""}`}
                key={item.id}
              >
                <PreviewMedia
                  item={item}
                  isPlaying={isPlaying}
                  onToggle={() =>
                    setActiveVideoId((current) => (current === item.id ? null : item.id))
                  }
                />
                <div className="home-menu-preview__body">
                  <span>{item.tag}</span>
                  <div>
                    <h3>{item.name}</h3>
                    <strong>{item.price}</strong>
                  </div>
                  <p>{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="home-menu-preview__footer">
          <p>
            Die gezeigten Gerichte und Preise dienen als vorläufige Orientierung bis zur finalen
            Abstimmung der Karte.
          </p>
          <Link className="button" href="/speisekarte">
            Alle Gerichte entdecken <ArrowUpRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
