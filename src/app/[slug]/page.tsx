import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactBand } from "@/components/ui/contact-band";
import { PageHero } from "@/components/ui/page-hero";
import { ArrowUpRight } from "@/components/ui/icons";
import { BreadcrumbJsonLd } from "@/components/seo/structured-data";
import { EditorialPage } from "@/features/editorial-page";
import { GalleryGrid } from "@/features/gallery-grid";
import { MenuShowcase } from "@/features/menu/menu-showcase";
import { localContentRepository } from "@/lib/local-content-repository";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const specialSlugs = ["wochenendcafe", "galerie", "faq", "impressum", "datenschutz"];

export async function generateStaticParams() {
  const pages = await localContentRepository.getPages();
  return [...pages.map((page) => ({ slug: page.slug })), ...specialSlugs.map((slug) => ({ slug }))];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = await localContentRepository.getPage(slug);
  const specials: Record<string, { title: string; description: string }> = {
    wochenendcafe: {
      title: "Wochenendcafé",
      description:
        "Geplantes Wochenendcafé in Merseburg-Meuschau mit Frühstück, Brunch, Kaffee und Kuchen.",
    },
    galerie: {
      title: "Galerie",
      description: "Reale Einblicke in Räume, Bar, Küche und Hofbereich des Kaffeehaus Meuschau.",
    },
    faq: {
      title: "Häufige Fragen",
      description: "Antworten zur geplanten Seminar- und Eventlocation Kaffeehaus Meuschau.",
    },
    impressum: {
      title: "Impressum",
      description: "Impressum – Angaben werden vor Veröffentlichung ergänzt.",
    },
    datenschutz: {
      title: "Datenschutz",
      description: "Datenschutzinformationen der Präsentationsdemo.",
    },
  };
  const current = page ? { title: page.title, description: page.description } : specials[slug];
  if (!current) return {};
  return { ...current, alternates: { canonical: `/${slug}` } };
}

export default async function DynamicPage({ params }: PageProps) {
  const { slug } = await params;
  const editorial = await localContentRepository.getPage(slug);
  if (editorial) return <EditorialPage page={editorial} />;

  if (slug === "galerie") {
    const images = await localContentRepository.getGallery();
    return (
      <>
        <BreadcrumbJsonLd name="Galerie" path="/galerie" />
        <PageHero
          eyebrow="Echte Einblicke"
          title="Räume mit Charakter."
          lead="Die Galerie zeigt die realen Innenräume und den Hof im aktuellen Zustand – ohne Stockmotive oder erfundene Veranstaltungen."
          image="/images/barraum.jpg"
          imageAlt="Barbereich des Kaffeehaus Meuschau"
        />
        <section className="section-pad">
          <div className="shell">
            <GalleryGrid images={images} />
          </div>
        </section>
        <ContactBand />
      </>
    );
  }

  if (slug === "wochenendcafe") {
    const menu = await localContentRepository.getMenu();
    return (
      <>
        <BreadcrumbJsonLd name="Wochenendcafé" path="/wochenendcafe" />
        <PageHero
          eyebrow="Am Wochenende"
          title="Zeit für Frühstück, Kaffee und Begegnung."
          lead="Das Café ergänzt die Seminar- und Eventlocation am Wochenende – als entspannter Treffpunkt für Menschen aus der Umgebung, Ausflügler und Radfahrer."
          image="/images/bar-detail.jpg"
          imageAlt="Barbereich im Kaffeehaus Meuschau"
          facts={[
            { label: "Angebot", value: "in Planung" },
            { label: "Zeitraum", value: "am Wochenende" },
            { label: "Start", value: "geplant 2027" },
          ]}
        />
        <section className="menu-section section-pad">
          <div className="shell">
            <div className="section-heading section-heading--split">
              <div>
                <span className="eyebrow">Digitale Karte</span>
                <h2>
                  Ein Vorgeschmack
                  <br />
                  auf die Struktur.
                </h2>
              </div>
              <p>
                Die Darstellung ordnet die geplanten Angebotsbereiche. Sie enthält bewusst keine
                erfundenen Speisen, Öffnungszeiten oder Preise und wird vor der Eröffnung durch die
                tatsächliche Karte ersetzt.
              </p>
            </div>
            <MenuShowcase categories={menu} />
          </div>
        </section>
        <ContactBand
          title="Fragen zum Wochenendcafé?"
          text="Geplante Eröffnung, Öffnungszeiten und das konkrete Angebot werden nach der finalen Abstimmung veröffentlicht."
        />
      </>
    );
  }

  if (slug === "faq") {
    const faq = await localContentRepository.getFaq();
    return (
      <>
        <BreadcrumbJsonLd name="Häufige Fragen" path="/faq" />
        <PageHero
          eyebrow="Gut vorbereitet"
          title="Fragen, die vor einer Anfrage entstehen."
          lead="Wir beantworten, was bereits feststeht – und kennzeichnen transparent, was noch abgestimmt wird."
          image="/images/seminarraum-leinwand.jpg"
          imageAlt="Seminarraum des Kaffeehaus Meuschau"
        />
        <section className="faq-section section-pad">
          <div className="shell faq-layout">
            <div>
              <span className="eyebrow">FAQ</span>
              <h2>Klarheit vor dem persönlichen Gespräch.</h2>
              <p>
                Wo Leistungen noch nicht feststehen, benennen wir den offenen Punkt. Technik,
                Catering, Preise, Zugang und Veranstaltungsregeln werden nach der Abstimmung mit dem
                Betreiber verbindlich ergänzt.
              </p>
            </div>
            <div className="faq-list">
              {faq.map((item) => (
                <details key={item.question}>
                  <summary>
                    {item.question}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{item.answer}</p>
                  {item.status !== "confirmed" ? (
                    <small>Redaktioneller Entwurf · noch abzustimmen</small>
                  ) : null}
                </details>
              ))}
            </div>
          </div>
        </section>
        <ContactBand />
      </>
    );
  }

  if (slug === "impressum" || slug === "datenschutz") {
    const privacy = slug === "datenschutz";
    return (
      <>
        <BreadcrumbJsonLd name={privacy ? "Datenschutz" : "Impressum"} path={`/${slug}`} />
        <section className="legal-page section-pad">
          <div className="shell legal-page__inner">
            <span className="eyebrow">Präsentationsentwurf</span>
            <h1>{privacy ? "Datenschutz" : "Impressum"}</h1>
            <p>
              {privacy
                ? "Diese Demo speichert keine Formulardaten, setzt keine Analyse- oder Marketing-Cookies und ist nicht für den öffentlichen Betrieb freigegeben."
                : "Die vollständigen Angaben zum verantwortlichen Betreiber werden vor der Veröffentlichung rechtlich geprüft und ergänzt."}
            </p>
            <div className="legal-placeholder">
              <strong>Noch nicht zur Veröffentlichung freigegeben</strong>
              <span>
                Betreiberangaben, Vertretungsberechtigung und rechtlich geprüfte Texte sind offene
                Projektpunkte.
              </span>
            </div>
            <Link className="text-link" href="/">
              Zur Startseite <ArrowUpRight />
            </Link>
          </div>
        </section>
      </>
    );
  }

  notFound();
}
