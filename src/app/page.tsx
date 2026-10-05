import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckIcon } from "@/components/ui/icons";
import { ContactBand } from "@/components/ui/contact-band";
import { galleryImages } from "@/content/gallery";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const paths = [
  {
    number: "01",
    label: "Tagsüber",
    title: "Seminare & Schulungen",
    text: "Persönlich geplanter Rahmen für Schulungen, Workshops, Meetings und gemeinsames Arbeiten.",
    href: "/seminare-tagungen",
  },
  {
    number: "02",
    label: "Abends",
    title: "Feiern & Events",
    text: "Familienfeste, persönliche Anlässe und kleinere Firmenveranstaltungen mit eigenem Charakter.",
    href: "/feiern-events",
  },
  {
    number: "03",
    label: "Am Wochenende",
    title: "Kaffee & Genuss",
    text: "Geplant sind Frühstück, Brunch, Kaffee und Kuchen – bewusst als ergänzendes Wochenendangebot.",
    href: "/wochenendcafe",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <Image
          src="/images/seminarraum-leinwand.jpg"
          alt="Großer Seminar- und Veranstaltungsraum im Kaffeehaus Meuschau"
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="home-hero__image"
        />
        <div className="home-hero__shade" />
        <div className="home-hero__grid" aria-hidden="true" />
        <div className="shell home-hero__content">
          <p className="home-hero__location">Merseburg · Meuschau</p>
          <h1>
            <span>Raum für</span>
            <em>besondere Begegnungen.</em>
          </h1>
          <p className="home-hero__lead">
            Seminar- und Eventlocation in Merseburg-Meuschau für Schulungen, Workshops, Feiern und
            Begegnungen – mit 60–75 Plätzen im Innenbereich plus Hof.
          </p>
          <div className="home-hero__actions">
            <Link className="button button--accent" href="/anfrage">
              Besichtigung anfragen <ArrowUpRight />
            </Link>
            <Link className="text-link text-link--light" href="/raeume-ausstattung">
              Räume entdecken <ArrowUpRight />
            </Link>
          </div>
          <div className="home-hero__meta">
            <span>Geplante Eröffnung</span>
            <strong>{siteConfig.plannedOpening}</strong>
          </div>
        </div>
      </section>

      <section className="intro-section section-pad">
        <div className="shell intro-section__grid">
          <div>
            <span className="eyebrow">Ein Ort · drei Perspektiven</span>
            <h2>
              Mehr als ein Café.
              <br />
              Ein Raum für Menschen.
            </h2>
          </div>
          <div>
            <p>
              Das Kaffeehaus Meuschau entsteht als eigenständige Seminar- und Eventlocation für
              Unternehmen, Vereine, Bildungsträger, Familien und private Gastgeber. Das Café ergänzt
              dieses Angebot am Wochenende.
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
            <Link className="path-card" href={path.href} key={path.number}>
              <div>
                <span className="path-card__number">{path.number}</span>
                <span className="eyebrow">{path.label}</span>
              </div>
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
              src="/images/seminarraum-tafel.jpg"
              alt="Großer Raum mit langen Tafeln"
              fill
              sizes="(max-width: 900px) 100vw, 62vw"
            />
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
            <span className="eyebrow">Zwei Wege · ein Ort</span>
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
                src="/images/barraum.jpg"
                alt="Barbereich des Kaffeehaus Meuschau"
                fill
                sizes="(max-width: 800px) 100vw, 50vw"
              />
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

      <section className="gallery-teaser section-pad">
        <div className="shell">
          <div className="section-heading section-heading--split">
            <div>
              <span className="eyebrow">Echte Einblicke</span>
              <h2>
                Der Ort,
                <br />
                wie er heute ist.
              </h2>
            </div>
            <div>
              <p>
                Keine austauschbaren Stockbilder: Die Galerie zeigt die realen Räume und den Hof im
                aktuellen Zustand.
              </p>
              <Link className="text-link" href="/galerie">
                Zur Galerie <ArrowUpRight />
              </Link>
            </div>
          </div>
          <div className="gallery-teaser__grid">
            {galleryImages.slice(2, 6).map((image, index) => (
              <figure key={image.src} className={index === 0 ? "is-large" : ""}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 760px) 100vw, 40vw"
                />
                <figcaption>{image.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="opening-section section-pad">
        <div className="shell opening-section__inner">
          <span className="opening-section__year">27</span>
          <div>
            <span className="eyebrow">In Vorbereitung</span>
            <h2>
              Geplante Eröffnung
              <br />
              im Frühjahr 2027.
            </h2>
            <p>
              Das Konzept, die Angebote und die betrieblichen Details werden derzeit vorbereitet.
              Konkrete Termine und Öffnungszeiten folgen nach der finalen Abstimmung.
            </p>
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
