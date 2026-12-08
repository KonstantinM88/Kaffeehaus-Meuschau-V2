import type { Metadata } from "next";
import { Suspense } from "react";
import { InquiryForm } from "@/features/forms/inquiry-form";
import { PageHero } from "@/components/ui/page-hero";
import { BreadcrumbJsonLd } from "@/components/seo/structured-data";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Besichtigung & Termin anfragen",
  description:
    "Unverbindliche Anfrage für eine Besichtigung oder Veranstaltung ab Frühjahr 2027 im Kaffeehaus Meuschau.",
  alternates: { canonical: "/anfrage" },
};

export default function InquiryPage() {
  return (
    <>
      <BreadcrumbJsonLd name="Besichtigung & Termin anfragen" path="/anfrage" />
      <PageHero
        eyebrow="Unverbindlich kennenlernen"
        title="Erzählen Sie uns von Ihrem Anlass."
        lead="Fragen Sie Veranstaltungen ab Frühjahr 2027 an. Mit Anlass, Wunschtermin, Dauer, Gästezahl und besonderen Anforderungen bereiten wir das persönliche Gespräch vor."
        image="/images/hofbereich.webp"
        imageAlt="Visualisierte Ansicht des Hofbereichs"
      />
      <section className="inquiry-section section-pad">
        <div className="shell inquiry-section__grid">
          <div className="inquiry-section__intro">
            <span className="eyebrow">Ihre Anfrage</span>
            <h2>Der erste Schritt ist persönlich.</h2>
            <p>
              Wir prüfen Ihren Wunschtermin und stimmen Raumnutzung, Ausstattung, Bewirtung und
              weitere Anforderungen persönlich mit Ihnen ab. Eine Anfrage ist unverbindlich und wird
              erst mit einer individuellen Bestätigung zur Reservierung.
            </p>
            <div className="contact-card">
              <span>Direkter Kontakt</span>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              <small>Kontakt ausschließlich per E-Mail</small>
            </div>
          </div>
          <Suspense
            fallback={
              <div className="inquiry-form inquiry-form--loading" aria-busy="true">
                Anfrageformular wird vorbereitet …
              </div>
            }
          >
            <InquiryForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
