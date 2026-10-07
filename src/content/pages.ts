import type { EditorialPage } from "@/content/types";

export const editorialPages: EditorialPage[] = [
  {
    slug: "seminare-tagungen",
    eyebrow: "Konzentriert zusammenkommen",
    title: "Raum für Seminare, Austausch und neue Ideen.",
    lead: "Ein vielseitiger Seminarraum in Merseburg-Meuschau für Schulungen, Workshops, Meetings und kleinere Firmenveranstaltungen mit persönlicher Planung.",
    description:
      "Seminar- und Tagungslocation in Merseburg-Meuschau für Schulungen, Workshops und Meetings mit bis zu 60–75 Personen.",
    heroImage: "/images/seminarraum-leinwand.webp",
    heroAlt: "Visualisierte Ansicht des Seminarraums mit Tischreihen und Projektionsfläche",
    facts: [
      { label: "Kapazität", value: "60–75 Personen" },
      { label: "Format", value: "Seminar · Workshop · Meeting" },
      { label: "Buchbar", value: "ab Frühjahr 2027" },
    ],
    sections: [
      {
        eyebrow: "Für Unternehmen & Organisationen",
        title: "Ein Arbeitstag mit Raum für Konzentration und Austausch.",
        body: [
          "Das Kaffeehaus Meuschau ist als regionaler Treffpunkt für Handwerksbetriebe, Versicherungen, Immobilienmakler, Steuerberater, Vereine, Bildungsträger sowie Yoga- und Gesundheitsangebote konzipiert.",
          "Ob interne Schulung, Kundentermin oder moderierter Workshop: Anlass, Gruppengröße und gewünschter Tagesablauf werden vorab gemeinsam geklärt. So entsteht ein passender Rahmen statt eines starren Standardpakets.",
        ],
        bullets: [
          "Schulungen und Weiterbildung",
          "Workshops und Teamformate",
          "Meetings und Kundentermine",
          "Vereins- und Verbandstreffen",
          "Yoga- und Gesundheitskurse",
        ],
        image: "/images/seminarraum-tafel.webp",
        imageAlt: "Visualisierte Ansicht des Veranstaltungsraums mit langen Tafeln",
      },
      {
        eyebrow: "Formate im Raum",
        title: "Vom Vortrag bis zur gemeinsamen Arbeitsrunde.",
        body: [
          "Die Räume lassen unterschiedliche Arbeitsformen zu. Reihen, Tafeln oder offene Tischgruppen stimmen wir passend zu Teilnehmerzahl und Ablauf mit Ihnen ab.",
          "Teilen Sie uns mit, ob Sie Präsentationstechnik, WLAN, Ton oder besondere Flächen benötigen. Wir prüfen Ihren Bedarf und stimmen die passende Ausstattung im persönlichen Gespräch mit Ihnen ab.",
        ],
        bullets: [
          "Anlass und Ziel der Veranstaltung",
          "Wunschtermin und zeitlicher Rahmen",
          "Teilnehmerzahl und gewünschte Arbeitsform",
          "Technik- und Verpflegungsbedarf",
        ],
        status: "draft",
      },
      {
        eyebrow: "Von der Anfrage zum Termin",
        title: "Persönlich planen statt anonym buchen.",
        body: [
          "Sie senden zunächst die wichtigsten Eckdaten. Anschließend werden Verfügbarkeit, Raumnutzung und offene Anforderungen persönlich besprochen.",
          "Eine Besichtigung hilft dabei, Tischordnung, Wege und Ablauf realistisch zu planen. Freie und bereits reservierte Termine werden zusätzlich in einem digitalen Veranstaltungskalender sichtbar sein.",
        ],
        image: "/images/seminarraum-leinwand.webp",
        imageAlt: "Visualisierte Ansicht des großen Seminarraums mit Projektionsfläche",
      },
    ],
    ctaTitle: "Planen Sie ein Seminar oder einen Workshop?",
    ctaText: "Senden Sie uns die Eckdaten – wir bereiten das persönliche Gespräch vor.",
  },
  {
    slug: "feiern-events",
    eyebrow: "Besondere Anlässe",
    title: "Feiern, die Raum für Nähe und Begegnung lassen.",
    lead: "Eine Eventlocation in Merseburg-Meuschau für Familienfeste, Firmenfeiern und persönliche Anlässe, bei denen Atmosphäre und ein eigener Rahmen zählen.",
    description:
      "Eventlocation in Merseburg-Meuschau für private Feiern und kleinere Firmenveranstaltungen.",
    heroImage: "/images/barraum.webp",
    heroAlt: "Visualisierte Ansicht des warm gestalteten Barbereichs",
    facts: [
      { label: "Anlässe", value: "privat & geschäftlich" },
      { label: "Innen", value: "60–75 Personen" },
      { label: "Zusätzlich", value: "Hofbereich" },
    ],
    sections: [
      {
        eyebrow: "Privat feiern",
        title: "Vom Geburtstag bis zum Wiedersehen mit der Schulklasse.",
        body: [
          "Vorgesehen sind Geburtstage, Jugendweihen, Einschulungen, Familienfeiern, Klassentreffen, Jubiläen und Trauerkaffee.",
          "Der Saal, der markante Barbereich und der ergänzende Hof schaffen unterschiedliche Zonen für gemeinsames Essen, Gespräche und Begegnungen. Welche Bereiche zu Ihrem Termin passen, stimmen wir individuell mit Ihnen ab.",
        ],
        bullets: [
          "Geburtstage und Jubiläen",
          "Jugendweihen und Einschulungen",
          "Familienfeiern und Klassentreffen",
          "Trauerkaffee in persönlichem Rahmen",
        ],
        image: "/images/seminarraum-tafel.webp",
        imageAlt: "Visualisierte Ansicht des großen Raums mit langen Tafeln",
      },
      {
        eyebrow: "Geschäftliche Anlässe",
        title: "Auch nach dem Arbeitstag gemeinsam zusammenkommen.",
        body: [
          "Neben Seminaren und Schulungen eignet sich das Kaffeehaus für kleinere Firmenveranstaltungen – etwa als gemeinsamer Jahresabschluss, Teamabend oder Anlass für Kunden und Partner.",
          "Die Planung beginnt mit Termin, Gästezahl und gewünschter Atmosphäre. Leistungen, Bewirtung und zeitlicher Rahmen fassen wir anschließend in einem individuellen Angebot zusammen.",
        ],
        image: "/images/barraum.webp",
        imageAlt: "Visualisierte Ansicht des Barbereichs als Treffpunkt",
      },
      {
        eyebrow: "Abendformate",
        title: "Kochabende und Verkostungen als besondere Formate.",
        body: [
          "Kochabende und Weinverkostungen können das Veranstaltungsprogramm ergänzen und schaffen einen genussvollen Rahmen für Gruppen.",
          "Aktuelle Formate, Termine und Konditionen erhalten Sie auf Anfrage.",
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
    title: "Vielseitige Räume mit eigenem Charakter.",
    lead: "Großer Veranstaltungsraum, markanter Barbereich, vorhandene Küchenfläche und ein ergänzender Hof – visualisierte Eindrücke einer möglichen künftigen Gestaltung.",
    description:
      "Räume des Kaffeehaus Meuschau: Veranstaltungsraum, Barbereich, Küchenfläche und Hof für Seminare und Feiern.",
    heroImage: "/images/seminarraum-tafel.webp",
    heroAlt: "Visualisierte Ansicht des Veranstaltungsraums",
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
          "Der große Raum lässt unterschiedliche Tischanordnungen für Schulung, Workshop, gemeinsames Essen oder Feier erkennen. Der feste Barbereich bildet einen zweiten atmosphärischen Mittelpunkt für Empfang, Pause und Austausch.",
          "Im Innenbereich finden je nach Bestuhlung und Veranstaltungsart 60 bis 75 Personen Platz. Die passende Aufteilung stimmen wir vor der Buchung mit Ihnen ab.",
        ],
        bullets: [
          "Großer, zusammenhängender Veranstaltungsraum",
          "Markanter Barbereich mit Sitzplätzen",
          "Verschiedene Tischordnungen als Planungsoption",
          "Persönliche Besichtigung vor der Veranstaltung",
        ],
        image: "/images/barraum.webp",
        imageAlt: "Visualisierte Ansicht des Barbereichs mit Sitzplätzen",
      },
      {
        eyebrow: "Küche & Hof",
        title: "Zusätzliche Bereiche erweitern die Möglichkeiten.",
        body: [
          "Eine Küchenfläche und ein Hofbereich sind auf den ursprünglichen Fotografien nachvollziehbar. Die bearbeiteten Visualisierungen zeigen eine mögliche künftige Gestaltung; konkrete Ausführung, Nutzung und Kapazität werden noch festgelegt.",
          "Ob Küche oder Bar durch Veranstalter, Caterer oder ausschließlich durch den Betrieb genutzt werden dürfen, ist noch offen. Deshalb verspricht die Website bewusst keine Selbstversorgung oder bestimmte Cateringform.",
        ],
        image: "/images/hofbereich.webp",
        imageAlt: "Visualisierte Ansicht des Hofbereichs mit Tischen und Sonnenschirm",
      },
      {
        eyebrow: "Ausstattung",
        title: "Was Sie benötigen, klären wir vorab.",
        body: [
          "Bestuhlung, Präsentationstechnik, WLAN, Ton, Beleuchtung und Anforderungen an die Zugänglichkeit stimmen wir passend zu Ihrer Veranstaltung ab.",
          "Nennen Sie Ihren Bedarf bereits in der Anfrage. So können wir frühzeitig klären, was vor Ort bereitsteht und welche Ergänzungen organisiert werden.",
        ],
        status: "draft",
      },
    ],
    ctaTitle: "Am besten persönlich erleben.",
    ctaText:
      "Fragen Sie eine Besichtigung an und klären Sie, welches Raumkonzept zu Ihrem Anlass passt.",
  },
  {
    slug: "preise-pakete",
    eyebrow: "Transparent angeboten",
    title: "Ein passendes Angebot statt unklarer Pauschalen.",
    lead: "Jede Veranstaltung hat einen eigenen Rahmen. Deshalb erhalten Sie ein nachvollziehbares Angebot, das Räume, Dauer, Personenzahl und gewünschte Leistungen berücksichtigt.",
    description: "Individuelle Angebote und Leistungsbausteine des Kaffeehaus Meuschau.",
    heroImage: "/images/bar-detail.webp",
    heroAlt: "Visualisierte Ansicht des Arbeitsbereichs hinter der Bar",
    sections: [
      {
        eyebrow: "Leistungsbausteine",
        title: "Klar vergleichen, individuell kombinieren.",
        body: [
          "Ihr Angebot führt Raum, Dauer, Personenzahl und abgestimmte Zusatzleistungen nachvollziehbar zusammen. So sehen Sie, welche Leistungen enthalten sind und welche Optionen ergänzt werden können.",
        ],
        bullets: [
          "Nutzungsbereich und Veranstaltungsdauer",
          "Personenzahl und gewünschte Tischordnung",
          "Aufbau, Abbau und mögliche Zusatzzeiten",
          "Abgestimmte Getränke- und Verpflegungsleistungen",
          "Reinigung und weitere vereinbarte Leistungen",
        ],
        status: "draft",
      },
      {
        eyebrow: "Individuelles Angebot",
        title: "Der Preis folgt dem tatsächlichen Bedarf.",
        body: [
          "Statt pauschaler Beispielpreise erhalten Sie eine Kalkulation, die zu Ihrem Anlass und dem gewünschten Leistungsumfang passt.",
          "Für eine erste Einschätzung benötigen wir Wunschtermin, Anlass, Gästezahl, Dauer und besondere Anforderungen. Auf dieser Grundlage erstellen wir ein transparentes Angebot.",
        ],
      },
      {
        eyebrow: "Planungssicherheit",
        title: "Diese Punkte gehören in ein verbindliches Angebot.",
        body: [
          "Vor einer Buchung sollen Leistungsumfang, Zahlungsbedingungen sowie Regeln zu Änderungen und Stornierung eindeutig dokumentiert sein.",
        ],
        bullets: [
          "Enthaltene Räume und Leistungen",
          "Veranstaltungs- und Übergabezeiten",
          "Zahlungsplan und mögliche Kaution",
          "Regelungen zu Reinigung, Schäden und Stornierung",
          "Verantwortlichkeiten für Bewirtung und Technik",
        ],
        status: "draft",
      },
    ],
    ctaTitle: "Sie möchten frühzeitig planen?",
    ctaText: "Senden Sie uns unverbindlich die wichtigsten Eckdaten.",
  },
];
