import type { EditorialPage } from "@/content/types";

export const editorialPages: EditorialPage[] = [
  {
    slug: "seminare-tagungen",
    eyebrow: "Konzentriert zusammenkommen",
    title: "Raum für Seminare, die etwas bewegen.",
    lead: "Ein vielseitiger Ort für Schulungen, Workshops, Meetings und kleinere Firmenveranstaltungen in Merseburg-Meuschau.",
    description: "Seminar- und Tagungslocation Kaffeehaus Meuschau für Gruppen bis 60–75 Personen.",
    heroImage: "/images/seminarraum-leinwand.jpg",
    heroAlt: "Seminarraum mit Tischreihen und Projektionsfläche",
    facts: [
      { label: "Kapazität", value: "60–75 Personen" },
      { label: "Format", value: "Seminar · Workshop · Meeting" },
      { label: "Start", value: "geplant ab Frühjahr 2027" },
    ],
    sections: [
      {
        eyebrow: "Für Unternehmen & Organisationen",
        title: "Ein Rahmen, der Konzentration und Austausch verbindet.",
        body: [
          "Das Kaffeehaus richtet sich an Handwerksbetriebe, Versicherungen, Immobilienmakler, Steuerberater, Vereine und Bildungsträger.",
          "Flexible Tischgruppen unterstützen Vortrag, Diskussion und gemeinsames Arbeiten. Technische Details und mögliche Zusatzleistungen werden passend zum Format abgestimmt.",
        ],
        bullets: ["Schulungen", "Workshops", "Meetings", "Vereinstreffen", "Gesundheitskurse"],
        image: "/images/seminarraum-tafel.jpg",
        imageAlt: "Veranstaltungsraum mit flexibel angeordneten Tischen",
      },
      {
        eyebrow: "Von der Idee zum Termin",
        title: "Persönlich planen statt anonym buchen.",
        body: [
          "In der Startphase steht eine qualifizierte Anfrage im Mittelpunkt. Anlass, Gruppengröße und Wunschtermin bilden die Grundlage für ein persönliches Gespräch und eine Besichtigung.",
        ],
        status: "draft",
      },
    ],
    ctaTitle: "Planen Sie ein Seminar oder einen Workshop?",
    ctaText: "Senden Sie uns die Eckdaten – wir bereiten das persönliche Gespräch vor.",
  },
  {
    slug: "feiern-events",
    eyebrow: "Besondere Anlässe",
    title: "Feiern, die Raum für Nähe lassen.",
    lead: "Für Familienfeste, Firmenfeiern und Begegnungen, bei denen Atmosphäre und ein persönlicher Rahmen zählen.",
    description:
      "Eventlocation in Merseburg-Meuschau für private Feiern und kleinere Firmenveranstaltungen.",
    heroImage: "/images/barraum.jpg",
    heroAlt: "Warmer Barbereich im Kaffeehaus Meuschau",
    facts: [
      { label: "Anlässe", value: "privat & geschäftlich" },
      { label: "Innen", value: "60–75 Personen" },
      { label: "Zusätzlich", value: "Hofbereich" },
    ],
    sections: [
      {
        eyebrow: "Privat feiern",
        title: "Vom Geburtstag bis zum Klassentreffen.",
        body: [
          "Vorgesehen sind Geburtstage, Jugendweihen, Einschulungen, Familienfeiern, Klassentreffen, Jubiläen und Trauerkaffee.",
          "Die konkrete Ausgestaltung entsteht im Gespräch. So vermeiden wir starre Versprechen, bevor Leistungen und Konditionen final feststehen.",
        ],
        image: "/images/seminarraum-tafel.jpg",
        imageAlt: "Großer Raum mit langen Tafeln",
      },
      {
        eyebrow: "Abends",
        title: "Feiern, Kochabende und Verkostungen als Konzept.",
        body: [
          "Das Grundkonzept nennt Feiern, Kochabende und Weinverkostungen als mögliche Abendformate. Verfügbarkeit, Durchführung und Partner werden vor Veröffentlichung abgestimmt.",
        ],
        status: "concept",
      },
    ],
    ctaTitle: "Welcher Anlass bringt Sie zusammen?",
    ctaText: "Erzählen Sie uns kurz von Termin, Gästezahl und gewünschtem Rahmen.",
  },
  {
    slug: "raeume-ausstattung",
    eyebrow: "Die Location",
    title: "Vielseitige Räume. Ein eigener Charakter.",
    lead: "Großer Veranstaltungsraum, markanter Barbereich, vorhandene Küche und ein ergänzender Hof – fotografiert im aktuellen Zustand.",
    description: "Räume und Ausstattung des Kaffeehaus Meuschau im Überblick.",
    heroImage: "/images/seminarraum-tafel.jpg",
    heroAlt: "Veranstaltungsraum des Kaffeehaus Meuschau",
    facts: [
      { label: "Innenraum", value: "60–75 Personen" },
      { label: "Bereiche", value: "Saal · Bar · Küche" },
      { label: "Außen", value: "Hofbereich" },
    ],
    sections: [
      {
        eyebrow: "Saal & Bar",
        title: "Von konzentriert bis gesellig.",
        body: [
          "Der große Raum lässt unterschiedliche Tischanordnungen erkennen. Der feste Barbereich schafft einen zweiten atmosphärischen Mittelpunkt.",
          "Welche Bestuhlungen, Technik und Nutzungsszenarien verbindlich angeboten werden, wird mit dem Betreiber finalisiert.",
        ],
        image: "/images/barraum.jpg",
        imageAlt: "Barbereich mit Sitzplätzen",
      },
      {
        eyebrow: "Küche & Hof",
        title: "Gute Voraussetzungen – Details nach Abstimmung.",
        body: [
          "Eine Küchenfläche und ein Hofbereich sind vorhanden. Die Website verspricht bewusst keine Catering-, Selbstversorger- oder Küchennutzung, solange die Regeln nicht feststehen.",
        ],
        image: "/images/hofbereich.jpg",
        imageAlt: "Hofbereich mit Tischen und Sonnenschirm",
      },
    ],
    ctaTitle: "Am besten persönlich erleben.",
    ctaText:
      "Fragen Sie eine Besichtigung an und klären Sie, welches Raumkonzept zu Ihrem Anlass passt.",
  },
  {
    slug: "preise-pakete",
    eyebrow: "Transparent vorbereitet",
    title: "Pakete entstehen aus dem tatsächlichen Bedarf.",
    lead: "Mietpreise und Leistungsbausteine werden derzeit entwickelt. Das Demo zeigt deshalb die spätere Logik, aber keine erfundenen Beträge.",
    description: "Geplante Preis- und Paketstruktur für das Kaffeehaus Meuschau.",
    heroImage: "/images/bar-detail.jpg",
    heroAlt: "Detail des Barbereichs im Kaffeehaus Meuschau",
    sections: [
      {
        eyebrow: "Künftige Bausteine",
        title: "Klar vergleichen, individuell kombinieren.",
        body: [
          "Eine spätere Paketstruktur kann Raum, Dauer, Personenzahl und bestätigte Zusatzleistungen transparent zusammenführen.",
        ],
        bullets: [
          "Raum und Zeitraum",
          "Personenzahl",
          "Bestuhlung",
          "Getränke/Catering nach Freigabe",
          "Reinigung und Zusatzzeiten",
        ],
        status: "draft",
      },
      {
        eyebrow: "Heute",
        title: "Noch keine veröffentlichten Preise.",
        body: [
          "Bis Leistungen, Verantwortlichkeiten und Betriebsabläufe geklärt sind, erhalten Interessenten eine individuelle Rückmeldung auf ihre Anfrage.",
        ],
      },
    ],
    ctaTitle: "Sie möchten frühzeitig planen?",
    ctaText: "Senden Sie uns unverbindlich die wichtigsten Eckdaten.",
  },
];
