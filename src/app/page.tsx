import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckIcon } from "@/components/ui/icons";
import { ContactBand } from "@/components/ui/contact-band";
import { faqItems } from "@/content/faq";
import { galleryImages } from "@/content/gallery";
import { siteConfig } from "@/content/site";
import { HomeEventPlanner } from "@/features/event-planner/home-event-planner";
import { HomeMenuPreview } from "@/features/menu/home-menu-preview";
import { localContentRepository } from "@/lib/local-content-repository";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const paths = [
  {
    label: "Tagsüber",
    title: "Seminare & Schulungen",
    text: "Persönlich geplanter Rahmen für Schulungen, Workshops, Meetings und gemeinsames Arbeiten.",
    href: "/seminare-tagungen",
  },
  {
    label: "Abends",
    title: "Feiern & Events",
    text: "Familienfeste, persönliche Anlässe und kleinere Firmenveranstaltungen mit eigenem Charakter.",
    href: "/feiern-events",
  },
  {
    label: "Am Wochenende",
    title: "Kaffee & Genuss",
    text: "Am Wochenende ergänzt das Café die Location mit Frühstück, Brunch, Kaffee und Kuchen – für einen entspannten Start in den Tag und gemeinsame Zeit.",
    href: "/wochenendcafe",
  },
];

// Steel factory-window panes over the hero photo; the index drives the staggered "lights on" sequence.
const heroPanes = Array.from({ length: 12 }, (_, index) => index);

const planningSteps = [
  {
    number: "01",
    title: "Eckdaten senden",
    text: "Anlass, Wunschtermin, Gästezahl und besondere Anforderungen bilden die Grundlage für das erste Gespräch.",
  },
  {
    number: "02",
    title: "Rahmen abstimmen",
    text: "Gemeinsam klären wir Verfügbarkeit, Raumnutzung und alle Punkte, die für Ihre Veranstaltung wichtig sind.",
  },
  {
    number: "03",
    title: "Räume kennenlernen",
    text: "Bei einer Besichtigung lassen sich Tischordnung, Wege und Ablauf realistisch planen, bevor etwas verbindlich wird.",
  },
];

const homeFaqItems = faqItems.filter((item) => item.status === "confirmed").slice(0, 4);

const homeMenuItemIds = ["bauernfruehstueck", "brezelknusper-obazda", "herzhaftes-genussbrett"];

export default async function HomePage() {
  const menu = await localContentRepository.getCafeMenu();
  const homeMenuItems = homeMenuItemIds.flatMap((id) => {
    const item = menu.items.find((candidate) => candidate.id === id);
    return item ? [item] : [];
  });

  return (
    <>
      <section className="home-hero">
        <div className="home-hero__stage">
          <div className="home-hero__window">
            <Image
              src="/images/seminarraum-leinwand.webp"
              alt="Visualisierte Ansicht des Seminar- und Veranstaltungsraums"
              fill
              loading="eager"
              fetchPriority="high"
              sizes="100vw"
              className="home-hero__image"
            />
            <div className="home-hero__panes" aria-hidden="true">
              {heroPanes.map((pane) => (
                <span key={pane} style={{ "--pane": pane } as CSSProperties} />
              ))}
            </div>
            <span className="visualization-label">Visualisierung</span>
          </div>
          <div className="shell home-hero__content">
            <p className="home-hero__location">
              Seminar- &amp; Eventlocation in Merseburg-Meuschau
            </p>
            <h1>
              <span>Raum für</span>
              <em>besondere Begegnungen.</em>
            </h1>
            <p className="home-hero__lead">
              Eine eigenständige Location für Unternehmen, Vereine, Bildungsträger, Familien und
              private Gastgeber – persönlich geplant für den jeweiligen Anlass.
            </p>
            <div className="home-hero__actions">
              <Link className="button button--accent" href="/anfrage">
                Besichtigung anfragen
              </Link>
              <Link className="text-link text-link--light" href="/raeume-ausstattung">
                Räume entdecken <ArrowUpRight />
              </Link>
            </div>
          </div>
          <div className="shell">
            <dl className="home-hero__facts" aria-label="Die wichtigsten Angaben">
              <div>
                <dt>Ausrichtung</dt>
                <dd>Seminare &amp; Events</dd>
              </div>
              <div>
                <dt>Kapazität</dt>
                <dd>
                  <strong>60–75 Personen</strong>
                  <span> + Hofbereich</span>
                </dd>
              </div>
              <div>
                <dt>Veranstaltungen ab</dt>
                <dd>{siteConfig.plannedOpening}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="intro-section section-pad">
        <div className="shell intro-section__grid">
          <div>
            <span className="eyebrow">Ein Ort, drei Tageszeiten</span>
            <h2>
              Mehr als ein Café.
              <br />
              <em>Ein Raum für Menschen.</em>
            </h2>
          </div>
          <div className="intro-section__copy">
            <p className="intro-section__lead">
              Das Kaffeehaus Meuschau ist eine eigenständige Seminar- und Eventlocation für
              Unternehmen, Vereine, Bildungsträger, Familien und private Gastgeber. Am Wochenende
              ergänzt das Café dieses Angebot.
            </p>
            <p>
              Das Nutzungskonzept folgt dem Tageslauf: konzentriert arbeiten und lernen am Tag,
              persönlich feiern am Abend und entspannt zusammenkommen am Wochenende.
            </p>
          </div>
        </div>
      </section>

      <section className="path-section section-pad section-pad--topless">
        <div className="shell path-grid">
          {paths.map((path) => (
            <Link className="path-card" href={path.href} key={path.href}>
              <span className="path-card__time">{path.label}</span>
              <h3>{path.title}</h3>
              <p>{path.text}</p>
              <span className="path-card__link">
                Mehr erfahren <ArrowUpRight />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="feature-story section-pad">
        <div className="shell feature-story__grid">
          <div className="feature-story__media">
            <Image
              src="/images/seminarraum-tafel.webp"
              alt="Visualisierte Ansicht des großen Raums mit langen Tafeln"
              fill
              sizes="(max-width: 900px) 100vw, 62vw"
            />
            <span className="visualization-label">Visualisierung</span>
          </div>
          <div className="feature-story__copy">
            <span className="eyebrow eyebrow--light">Der große Raum</span>
            <h2>
              Flexibel gedacht.
              <br />
              Persönlich geplant.
            </h2>
            <p>
              Ob Schulung, Workshop, Firmenabend oder Familienfeier: Anlass, Gruppengröße,
              Tischordnung und Ablauf werden vor einer verbindlichen Vereinbarung persönlich
              besprochen.
            </p>
            <dl>
              <div>
                <dt>Kapazität</dt>
                <dd>60–75 Personen</dd>
              </div>
              <div>
                <dt>Erweiterung</dt>
                <dd>Hofbereich</dd>
              </div>
            </dl>
            <Link className="text-link text-link--light" href="/raeume-ausstattung">
              Räume & Ausstattung <ArrowUpRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="audience-section section-pad">
        <div className="shell">
          <div className="section-heading">
            <span className="eyebrow">Zwei Wege, ein Ort</span>
            <h2>
              Für konzentrierte Tage.
              <br />
              Für persönliche Momente.
            </h2>
          </div>
          <div className="audience-grid">
            <article>
              <span>Business</span>
              <h3>Seminare & Tagungen</h3>
              <p>Für Unternehmen, Vereine, Bildungsträger und Gesundheitsangebote.</p>
              <ul>
                <li>
                  <CheckIcon />
                  Schulungen & Workshops
                </li>
                <li>
                  <CheckIcon />
                  Meetings & Vereinstreffen
                </li>
                <li>
                  <CheckIcon />
                  Kleine Firmenveranstaltungen
                </li>
              </ul>
              <Link href="/seminare-tagungen">
                Business entdecken <ArrowUpRight />
              </Link>
            </article>
            <article className="audience-card--image">
              <Image
                src="/images/barraum.webp"
                alt="Visualisierte Ansicht des Barbereichs"
                fill
                sizes="(max-width: 800px) 100vw, 50vw"
              />
              <span className="visualization-label">Visualisierung</span>
            </article>
            <article>
              <span>Privat</span>
              <h3>Feiern & Begegnungen</h3>
              <p>Für Anlässe, bei denen Nähe, Atmosphäre und ein persönlicher Rahmen zählen.</p>
              <ul>
                <li>
                  <CheckIcon />
                  Geburtstage & Jugendweihen
                </li>
                <li>
                  <CheckIcon />
                  Einschulungen & Klassentreffen
                </li>
                <li>
                  <CheckIcon />
                  Familien- & Trauerkaffee
                </li>
              </ul>
              <Link href="/feiern-events">
                Anlässe entdecken <ArrowUpRight />
              </Link>
            </article>
          </div>
        </div>
      </section>

      <HomeMenuPreview items={homeMenuItems} />

      <section className="planning-section section-pad">
        <div className="shell">
          <div className="section-heading section-heading--split">
            <div>
              <span className="eyebrow eyebrow--light">Persönlich geplant</span>
              <h2>
                In drei Schritten
                <br />
                zur passenden Lösung.
              </h2>
            </div>
            <div>
              <p>
                Keine anonyme Sofortbuchung: Zuerst prüfen wir gemeinsam, ob Raum, Termin und
                Rahmenbedingungen zu Ihrem Vorhaben passen.
              </p>
              <Link className="text-link text-link--light" href="/anfrage">
                Anfrage starten <ArrowUpRight />
              </Link>
            </div>
          </div>
          <ol className="planning-grid">
            {planningSteps.map((step) => (
              <li key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <HomeEventPlanner />
        </div>
      </section>

      <section className="gallery-teaser section-pad">
        <div className="shell">
          <div className="section-heading section-heading--split">
            <div>
              <span className="eyebrow">Visualisierte Einblicke</span>
              <h2>
                Der Ort,
                <br />
                wie er wirken kann.
              </h2>
            </div>
            <div>
              <p>
                Die bearbeiteten Ansichten basieren auf den ursprünglichen Aufnahmen und zeigen eine
                mögliche künftige Gestaltung von Räumen und Hof.
              </p>
              <Link className="text-link" href="/galerie">
                Zur Galerie <ArrowUpRight />
              </Link>
            </div>
          </div>
        </div>
        {/* Rundgang: pinned horizontal walk through all rooms where scroll-driven animations are
            supported; elsewhere a native swipe strip. */}
        <div className="gallery-tour">
          <div
            className="gallery-tour__viewport"
            role="region"
            aria-label="Rundgang durch die visualisierten Räume"
            tabIndex={0}
          >
            <div className="gallery-tour__track">
              {galleryImages.map((image) => (
                <figure
                  key={image.src}
                  className={image.src === "/images/hofbereich.webp" ? "is-courtyard" : undefined}
                >
                  <div className="gallery-tour__frame">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 760px) 82vw, 60vw"
                    />
                  </div>
                  <span className="visualization-label">Visualisierung</span>
                  <figcaption>{image.caption}</figcaption>
                </figure>
              ))}
            </div>
            <div className="gallery-tour__progress" aria-hidden="true">
              <span />
            </div>
          </div>
        </div>
      </section>

      <section className="home-faq section-pad">
        <div className="shell home-faq__grid">
          <div className="home-faq__intro">
            <span className="eyebrow">Gut zu wissen</span>
            <h2>Die wichtigsten Fragen vor Ihrer Anfrage.</h2>
            <p>
              Wir beantworten, was bereits feststeht. Offene Angaben zu Technik, Bewirtung, Preisen
              und Zugänglichkeit kennzeichnen wir transparent auf der vollständigen FAQ-Seite.
            </p>
            <Link className="text-link" href="/faq">
              Alle Fragen ansehen <ArrowUpRight />
            </Link>
          </div>
          <div className="faq-list">
            {homeFaqItems.map((item) => (
              <details key={item.question}>
                <summary>
                  {item.question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="opening-section section-pad">
        <div className="shell opening-section__inner">
          <span className="opening-section__year" aria-hidden="true">
            27
          </span>
          <div>
            <span className="eyebrow">Jetzt anfragen</span>
            <h2>
              Veranstaltungen ab
              <br /> Frühjahr 2027.
            </h2>
            <p>
              Für Seminare, Firmenveranstaltungen und private Feiern ab Frühjahr 2027 können Sie uns
              bereits jetzt Ihren Wunschtermin und die wichtigsten Eckdaten senden. Verfügbarkeit
              und Rahmenbedingungen stimmen wir anschließend persönlich mit Ihnen ab.
            </p>
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
