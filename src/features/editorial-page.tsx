import Image from "next/image";
import { ContactBand } from "@/components/ui/contact-band";
import { PageHero } from "@/components/ui/page-hero";
import { CheckIcon } from "@/components/ui/icons";
import { BreadcrumbJsonLd } from "@/components/seo/structured-data";
import type { EditorialPage as EditorialPageData } from "@/content/types";

export function EditorialPage({ page }: { page: EditorialPageData }) {
  return (
    <>
      <BreadcrumbJsonLd name={page.title} path={`/${page.slug}`} />
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        lead={page.lead}
        image={page.heroImage}
        imageAlt={page.heroAlt}
        facts={page.facts}
      />
      <div className="editorial-sections">
        {page.sections.map((section, index) => (
          <section
            className={`editorial-section${index % 2 ? " editorial-section--reverse" : ""}`}
            key={section.title}
          >
            <div className="shell editorial-section__grid">
              <div className="editorial-section__copy">
                {section.eyebrow ? <span className="eyebrow">{section.eyebrow}</span> : null}
                <h2>{section.title}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.bullets ? (
                  <ul className="check-list">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>
                        <CheckIcon />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {section.status && section.status !== "confirmed" ? (
                  <span className="draft-label">Details stimmen wir individuell mit Ihnen ab</span>
                ) : null}
              </div>
              {section.image ? (
                <div className="editorial-section__media">
                  <Image
                    src={section.image}
                    alt={section.imageAlt ?? ""}
                    fill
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
      <ContactBand title={page.ctaTitle} text={page.ctaText} />
    </>
  );
}
