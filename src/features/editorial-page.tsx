import { ContactBand } from "@/components/ui/contact-band";
import { EditorialImage } from "@/components/ui/editorial-image";
import { PageHero } from "@/components/ui/page-hero";
import { CheckIcon } from "@/components/ui/icons";
import { BreadcrumbJsonLd } from "@/components/seo/structured-data";
import type { EditorialPage as EditorialPageData } from "@/content/types";
import type { ReactNode } from "react";

export type EditorialEditTarget = "hero" | "facts" | "contact" | number | `bullets:${number}`;

interface EditorialPageProps {
  page: EditorialPageData;
  editControl?: (target: EditorialEditTarget) => ReactNode;
}

export function EditorialPage({ page, editControl }: EditorialPageProps) {
  return (
    <>
      {editControl ? null : <BreadcrumbJsonLd name={page.title} path={`/${page.slug}`} />}
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        lead={page.lead}
        image={page.heroImage}
        responsiveImage={page.responsiveHeroImage}
        imageAlt={page.heroAlt}
        facts={page.facts}
        editControl={editControl?.("hero")}
        factsEditControl={editControl?.("facts")}
      />
      <div className="editorial-sections">
        {page.sections.map((section, index) => (
          <section
            className={`editorial-section${index % 2 ? " editorial-section--reverse" : ""}`}
            key={index}
          >
            {editControl?.(index)}
            <div className="shell editorial-section__grid">
              <div className="editorial-section__copy">
                {section.eyebrow ? <span className="eyebrow">{section.eyebrow}</span> : null}
                <h2>{section.title}</h2>
                {section.body.map((paragraph, paragraphIndex) => (
                  <p key={paragraphIndex}>{paragraph}</p>
                ))}
                <SectionBullets
                  items={section.bullets}
                  editControl={editControl?.(`bullets:${index}`)}
                />
                {section.status && section.status !== "confirmed" ? (
                  <span className="draft-label">Details stimmen wir individuell mit Ihnen ab</span>
                ) : null}
              </div>
              {section.image || section.responsiveImage ? (
                <div className="editorial-section__media">
                  <EditorialImage
                    src={section.image}
                    responsive={section.responsiveImage}
                    alt={section.imageAlt ?? ""}
                    sizes="(max-width: 900px) 100vw, 50vw"
                  />
                  <span className="visualization-label">Visualisierung</span>
                </div>
              ) : (
                <div className="editorial-section__brand-art" aria-hidden="true">
                  <picture>
                    <source media="(max-width: 520px)" srcSet="/images/brand/km-logo-480.webp" />
                    <source media="(max-width: 900px)" srcSet="/images/brand/km-logo-768.webp" />
                    {/* The three checked WebP variants are intentionally served without runtime transformation. */}
                    <img
                      src="/images/brand/km-logo-1200.webp"
                      alt=""
                      width="1200"
                      height="760"
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                </div>
              )}
            </div>
          </section>
        ))}
      </div>
      <ContactBand
        title={page.ctaTitle}
        text={page.ctaText}
        editControl={editControl?.("contact")}
      />
    </>
  );
}

function SectionBullets({ items, editControl }: { items?: string[]; editControl?: ReactNode }) {
  const list = items?.length ? (
    <ul className="check-list">
      {items.map((item, index) => (
        <li key={index}>
          <CheckIcon />
          {item}
        </li>
      ))}
    </ul>
  ) : null;

  return editControl ? (
    <div className="editorial-section__bullets-editor">
      {list}
      {editControl}
    </div>
  ) : (
    list
  );
}
