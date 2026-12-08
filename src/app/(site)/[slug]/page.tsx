import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { adminTranslator } from "@/cms/admin-copy";
import { ContactBand } from "@/components/ui/contact-band";
import { PageHero } from "@/components/ui/page-hero";
import { ArrowUpRight } from "@/components/ui/icons";
import { BreadcrumbJsonLd } from "@/components/seo/structured-data";
import { EditorialPage } from "@/features/editorial-page";
import { GalleryGrid } from "@/features/gallery-grid";
import { MenuShowcase } from "@/features/menu/menu-showcase";
import { editorialPageRepository } from "@/lib/editorial-page-repository";
import { getEditorialSession } from "@/lib/editorial-session";
import { localContentRepository } from "@/lib/local-content-repository";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = await editorialPageRepository.getPage(slug);
  const specials: Record<string, { title: string; description: string }> = {
    wochenendcafe: {
      title: "Wochenendcafé",
      description:
        "Wochenendcafé in Merseburg-Meuschau mit Frühstück, Brunch, Kaffee und Kuchen ab Frühjahr 2027.",
    },
    galerie: {
      title: "Galerie",
      description:
        "Bearbeitete Visualisierungen der Räume, Bar, Küche und des Hofbereichs im Kaffeehaus Meuschau.",
    },
    faq: {
      title: "Häufige Fragen",
      description: "Antworten zur Seminar- und Eventlocation Kaffeehaus Meuschau.",
    },
    impressum: {
      title: "Impressum",
      description: "Impressum – Angaben werden vor Veröffentlichung ergänzt.",
    },
    datenschutz: {
      title: "Datenschutz",
      description: "Datenschutzinformationen des Kaffeehaus Meuschau.",
    },
  };
  const current = page ? { title: page.title, description: page.description } : specials[slug];
  if (!current) return {};
  return { ...current, alternates: { canonical: `/${slug}` } };
}

export default async function DynamicPage({ params }: PageProps) {
  const { slug } = await params;
  const editorial = await editorialPageRepository.getPage(slug);
  if (editorial) {
    const session = await getEditorialSession();
    return (
      <>
        {session ? (
          <div className="editor-entry shell">
            <Link className="text-link" href={`/redaktion/${slug}`} lang={session.language}>
              {adminTranslator(session.language)("Seite bearbeiten")}
            </Link>
          </div>
        ) : null}
        <EditorialPage page={editorial} />
      </>
    );
  }

  if (slug === "galerie") {
    const images = await localContentRepository.getGallery();
    return (
      <>
        <BreadcrumbJsonLd name="Galerie" path="/galerie" />
        <PageHero
          eyebrow="Visualisierte Einblicke"
          title="Räume mit Charakter."
          lead="Die Galerie zeigt bearbeitete Visualisierungen auf Grundlage der ursprünglichen Aufnahmen. Gestaltung und Details können vom späteren Erscheinungsbild abweichen."
          image="/images/barraum.webp"
          imageAlt="Visualisierte Ansicht des Barbereichs"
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
          image="/images/bar-detail.webp"
          imageAlt="Visualisierte Ansicht des Barbereichs"
          facts={[
            { label: "Angebot", value: "Frühstück · Kaffee · Kuchen" },
            { label: "Zeitraum", value: "am Wochenende" },
            { label: "Start", value: "Frühjahr 2027" },
          ]}
        />
        <section className="menu-section section-pad">
          <div className="shell">
            <div className="section-heading section-heading--split">
              <div>
                <span className="eyebrow">Wochenendangebot</span>
                <h2>
                  Genuss und Begegnung
                  <br />
                  am Wochenende.
                </h2>
              </div>
              <p>
                Frühstück, Brunch, Kaffee, Kuchen und ausgewählte Veranstaltungen bilden das
                Wochenendangebot. Die aktuelle Auswahl, Preise und Öffnungszeiten veröffentlichen
                wir zum Betriebsbeginn.
              </p>
            </div>
            <MenuShowcase categories={menu} />
            <div className="menu-section__link">
              <Link className="text-link text-link--light" href="/speisekarte">
                Vorläufige Speisekarte ansehen <ArrowUpRight />
              </Link>
            </div>
          </div>
        </section>
        <ContactBand
          title="Fragen zum Wochenendcafé?"
          text="Das Kaffeehaus startet im Frühjahr 2027. Schreiben Sie uns, wenn Sie vorab über Öffnungszeiten und Angebote informiert werden möchten."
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
          lead="Hier finden Sie die wichtigsten Antworten zu Veranstaltungen, Räumen, Angeboten und dem Start im Frühjahr 2027."
          image="/images/seminarraum-leinwand.webp"
          imageAlt="Visualisierte Ansicht des Seminarraums"
        />
        <section className="faq-section section-pad">
          <div className="shell faq-layout">
            <div>
              <span className="eyebrow">FAQ</span>
              <h2>Klarheit vor dem persönlichen Gespräch.</h2>
              <p>
                Technik, Bewirtung, Raumnutzung und der Ablauf hängen von Ihrem Veranstaltungsformat
                ab. Die Einzelheiten stimmen wir persönlich mit Ihnen ab.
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
                    <small>Details werden passend zur Veranstaltung abgestimmt</small>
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
            <span className="eyebrow">Rechtliche Informationen</span>
            <h1>{privacy ? "Datenschutz" : "Impressum"}</h1>
            <p>
              {privacy
                ? "Beim Aufruf dieser Website werden keine Analyse- oder Marketing-Cookies gesetzt. Beim Absenden einer Anfrage werden Ihre Angaben per E-Mail an das Kaffeehaus Meuschau übermittelt. Die Anwendung speichert die Anfrage derzeit nicht zusätzlich in einer eigenen Kundendatenbank."
                : "Die vollständigen Angaben zum verantwortlichen Betreiber werden vor dem öffentlichen Betriebsstart ergänzt."}
            </p>
            <div className="legal-placeholder">
              <strong>Ergänzung vor dem öffentlichen Betriebsstart</strong>
              <span>
                Betreiberangaben, Vertretungsberechtigung und die abschließend geprüften Rechtstexte
                werden vor der Freischaltung vollständig hinterlegt.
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
