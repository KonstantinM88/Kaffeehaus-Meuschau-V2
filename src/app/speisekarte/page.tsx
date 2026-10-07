import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { ContactBand } from "@/components/ui/contact-band";
import { BreadcrumbJsonLd } from "@/components/seo/structured-data";
import { CafeMenuExperience } from "@/features/menu/cafe-menu-experience";
import { localContentRepository } from "@/lib/local-content-repository";

export const metadata: Metadata = {
  title: "Speisekarte",
  description:
    "Vorläufige Wochenendkarte des Kaffeehaus Meuschau mit Frühstück, Brunch, kleinen Gerichten sowie Angeboten für Seminare und Feiern.",
  alternates: { canonical: "/speisekarte" },
};

const buffetFormats = [
  {
    number: "01",
    title: "Kaffeepause",
    text: "Kaffee, kleine süße Begleiter und eine Pause, die sich passend in den Seminartag einfügt.",
  },
  {
    number: "02",
    title: "Herzhafter Empfang",
    text: "Kleine Gerichte und unkomplizierte Häppchen für Ankommen, Austausch und kurze Pausen.",
  },
  {
    number: "03",
    title: "Individuelles Buffet",
    text: "Umfang, Ablauf und Auswahl werden passend zu Anlass, Gästezahl und gewünschtem Rahmen geplant.",
  },
];

export default async function SpeisekartePage() {
  const menu = await localContentRepository.getCafeMenu();

  return (
    <>
      <BreadcrumbJsonLd name="Speisekarte" path="/speisekarte" />

      <section className="menu-page-hero">
        <div className="shell menu-page-hero__grid">
          <div className="menu-page-hero__copy">
            <span className="eyebrow">Wochenendcafé · Frühjahr 2027</span>
            <h1>
              Eine kleine Karte.
              <em>Viel Zeit zum Genießen.</em>
            </h1>
            <p>
              Frühstück, Brunch und ausgewählte herzhafte Gerichte begleiten entspannte Wochenenden
              im Kaffeehaus Meuschau. Für Seminare und Feiern entsteht zusätzlich ein individuell
              planbares Verpflegungsangebot.
            </p>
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
              <span>
                Die Karte wird bis zum Betriebsstart weiterentwickelt und saisonal ergänzt.
              </span>
            </div>
          </div>

          <figure className="menu-page-hero__media">
            <picture>
              <source media="(max-width: 760px)" srcSet="/menu-media/bauernfruehstueck-640.webp" />
              <img
                src="/menu-media/bauernfruehstueck-1024.webp"
                alt="Beispielabbildung eines herzhaften Frühstücks"
                width="1024"
                height="1024"
                loading="eager"
                decoding="async"
              />
            </picture>
            <figcaption>
              <span>Beispielabbildung</span>
              Herzhafter Auftakt für das Wochenende
            </figcaption>
          </figure>
        </div>
      </section>

      <CafeMenuExperience menu={menu} />

      <section className="buffet-section section-pad">
        <div className="shell">
          <div className="buffet-section__heading">
            <span className="eyebrow">Für Seminare & Feiern</span>
            <h2>Verpflegung, die zum Anlass passt.</h2>
            <p>
              Neben der Wochenendkarte planen wir Pausenverpflegung und Buffets passend zu Ihrem
              Veranstaltungsformat. Die konkrete Auswahl entsteht im persönlichen Gespräch.
            </p>
          </div>
          <div className="buffet-grid">
            {buffetFormats.map((format) => (
              <article key={format.number}>
                <span>{format.number}</span>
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

      <ContactBand
        title="Welche Verpflegung passt zu Ihrem Anlass?"
        text="Teilen Sie uns Gästezahl, Tagesablauf und Wünsche mit. Wir besprechen die passende Lösung persönlich mit Ihnen."
      />
    </>
  );
}
