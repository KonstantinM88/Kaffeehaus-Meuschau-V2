import type { Metadata } from "next";
import { InquiryForm } from "@/features/forms/inquiry-form";
import { PageHero } from "@/components/ui/page-hero";
import { BreadcrumbJsonLd } from "@/components/seo/structured-data";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Besichtigung & Termin anfragen",
  description:
    "Unverbindliche Demo-Anfrage für eine Besichtigung oder Veranstaltung im Kaffeehaus Meuschau.",
  alternates: { canonical: "/anfrage" },
};

export default function InquiryPage() {
  return (
    <>
      <BreadcrumbJsonLd name="Besichtigung & Termin anfragen" path="/anfrage" />
      <PageHero
        eyebrow="Unverbindlich kennenlernen"
        title="Erzählen Sie uns von Ihrem Anlass."
        lead="Mit wenigen Eckdaten bereiten wir das persönliche Gespräch und eine mögliche Besichtigung vor."
        image="/images/hofbereich.jpg"
        imageAlt="Hofbereich des Kaffeehaus Meuschau"
      />
      <section className="inquiry-section section-pad">
        <div className="shell inquiry-section__grid">
          <div className="inquiry-section__intro">
            <span className="eyebrow">Ihre Anfrage</span>
            <h2>Der erste Schritt ist persönlich.</h2>
            <p>
              Der Kalender mit belegten Terminen folgt in einer späteren Ausbaustufe. Aktuell dient
              der Wunschtermin als Grundlage für die Abstimmung.
            </p>
            <div className="contact-card">
              <span>Direkter Kontakt</span>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              <small>Keine Telefonnummer vorgesehen</small>
            </div>
          </div>
          <InquiryForm />
        </div>
      </section>
    </>
  );
}
