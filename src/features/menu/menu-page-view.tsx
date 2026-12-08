import type { ReactNode } from "react";
import Link from "next/link";
import type { MenuPageContent } from "@/cms/map-menu-page";
import { ArrowUpRight } from "@/components/ui/icons";
import { ContactBand } from "@/components/ui/contact-band";
import { EditorialImage } from "@/components/ui/editorial-image";
import { CafeMenuExperience } from "./cafe-menu-experience";

export type MenuEditTarget =
  "menu-hero" | "menu-intro" | "menu-categories" | "menu-buffet" | `menu-dish:${number}:${number}`;

export type MenuEditControls = (target: MenuEditTarget) => ReactNode;

export function MenuPageView({
  menu,
  editControl,
  contactEditControl,
}: {
  menu: MenuPageContent;
  editControl?: MenuEditControls;
  contactEditControl?: ReactNode;
}) {
  return (
    <>
      <section className="menu-page-hero">
        {editControl?.("menu-hero")}
        <div className="shell menu-page-hero__grid">
          <div className="menu-page-hero__copy">
            <span className="eyebrow">{menu.eyebrow}</span>
            <h1>
              {menu.title}
              {menu.accent ? <em>{menu.accent}</em> : null}
            </h1>
            <p>{menu.lead}</p>
            <div className="menu-page-hero__actions">
              <a className="button button--accent" href="#cafe-menu">
                Karte entdecken <ArrowUpRight />
              </a>
              <Link className="text-link" href="/anfrage">
                Veranstaltung anfragen <ArrowUpRight />
              </Link>
            </div>
            <div className="menu-page-hero__note">
              <strong>Vorläufige Auswahl</strong>
              {menu.heroNote ? <span>{menu.heroNote}</span> : null}
            </div>
          </div>

          <figure className="menu-page-hero__media">
            {menu.heroImage ? (
              <EditorialImage
                responsive={menu.heroImage}
                alt={menu.heroAlt}
                sizes="(max-width: 760px) 100vw, 45vw"
                eager
              />
            ) : (
              <picture>
                <source
                  media="(max-width: 760px)"
                  srcSet="/menu-media/bauernfruehstueck-640.webp"
                />
                <img
                  src="/menu-media/bauernfruehstueck-1024.webp"
                  alt={menu.heroAlt}
                  width="1024"
                  height="1024"
                  loading="eager"
                  decoding="async"
                />
              </picture>
            )}
            <figcaption>
              <span>Beispielabbildung</span>
              {menu.heroCaption}
            </figcaption>
          </figure>
        </div>
      </section>

      <CafeMenuExperience menu={menu} editControl={editControl} />

      <section className="buffet-section section-pad">
        {editControl?.("menu-buffet")}
        <div className="shell">
          <div className="buffet-section__heading">
            <span className="eyebrow">{menu.buffetEyebrow}</span>
            <h2>{menu.buffetTitle}</h2>
            <p>{menu.buffetText}</p>
          </div>
          <div className="buffet-grid">
            {menu.buffetFormats.map((format, index) => (
              <article key={index}>
                <h3>{format.title}</h3>
                <p>{format.text}</p>
              </article>
            ))}
          </div>
          <Link className="text-link" href="/anfrage">
            Verpflegung mit der Veranstaltung anfragen <ArrowUpRight />
          </Link>
        </div>
      </section>

      <ContactBand title={menu.ctaTitle} text={menu.ctaText} editControl={contactEditControl} />
    </>
  );
}
