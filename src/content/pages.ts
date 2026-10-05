import type { EditorialPage } from "@/content/types";

export const editorialPages: EditorialPage[] = [
  {
    slug: "seminare-tagungen",
    eyebrow: "Konzentriert zusammenkommen",
    title: "Raum für Seminare, Austausch und neue Ideen.",
    lead: "Ein vielseitiger Seminarraum in Merseburg-Meuschau für Schulungen, Workshops, Meetings und kleinere Firmenveranstaltungen mit persönlicher Planung.",
    description:
      "Seminar- und Tagungslocation in Merseburg-Meuschau für Schulungen, Workshops und Meetings mit bis zu 60–75 Personen.",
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
        image: "/images/seminarraum-tafel.jpg",
        imageAlt: "Veranstaltungsraum mit flexibel angeordneten Tischen",
      },
      {
        eyebrow: "Formate im Raum",
        title: "Vom Vortrag bis zur gemeinsamen Arbeitsrunde.",
        body: [
          "Die vorhandenen Räume bieten eine Grundlage für unterschiedliche Arbeitsformen. Reihen, Tafeln oder offene Tischgruppen sind als mögliche Szenarien vorgesehen; die verbindlichen Bestuhlungsvarianten werden noch festgelegt.",
          "Auch die technische Ausstattung wird nicht pauschal versprochen. Teilen Sie uns mit, ob Sie Präsentationstechnik, WLAN, Ton oder besondere Flächen benötigen – diese Punkte werden im persönlichen Gespräch geprüft.",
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
          "Eine Besichtigung hilft dabei, Tischordnung, Wege und Ablauf realistisch zu planen. Die öffentliche Anzeige freier und bereits reservierter Termine ist für eine spätere Ausbaustufe vorgesehen.",
        ],
        image: "/images/seminarraum-leinwand.jpg",
        imageAlt: "Großer Seminarraum mit Projektionsfläche",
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
        title: "Vom Geburtstag bis zum Wiedersehen mit der Schulklasse.",
        body: [
          "Vorgesehen sind Geburtstage, Jugendweihen, Einschulungen, Familienfeiern, Klassentreffen, Jubiläen und Trauerkaffee.",
          "Der Saal, der markante Barbereich und der ergänzende Hof schaffen unterschiedliche Zonen für gemeinsames Essen, Gespräche und Begegnungen. Welche Bereiche für einen Termin verbindlich zur Verfügung stehen, wird individuell abgestimmt.",
        ],
        bullets: [
          "Geburtstage und Jubiläen",
          "Jugendweihen und Einschulungen",
          "Familienfeiern und Klassentreffen",
          "Trauerkaffee in persönlichem Rahmen",
        ],
        image: "/images/seminarraum-tafel.jpg",
        imageAlt: "Großer Raum mit langen Tafeln",
      },
      {
        eyebrow: "Geschäftliche Anlässe",
        title: "Auch nach dem Arbeitstag gemeinsam zusammenkommen.",
        body: [
          "Neben Seminaren und Schulungen ist das Kaffeehaus für kleinere Firmenveranstaltungen vorgesehen – etwa als gemeinsamer Jahresabschluss, Teamabend oder Anlass für Kunden und Partner.",
          "Die Planung beginnt mit Termin, Gästezahl und gewünschter Atmosphäre. Leistungen, Bewirtung und zeitlicher Rahmen werden erst nach Abstimmung verbindlich angeboten.",
        ],
        image: "/images/barraum.jpg",
        imageAlt: "Barbereich als Treffpunkt für Veranstaltungen",
      },
      {
        eyebrow: "Abendformate",
        title: "Kochabende und Verkostungen als mögliche Ergänzung.",
        body: [
          "Das Grundkonzept nennt Kochabende und Weinverkostungen als mögliche Veranstaltungsformate. Sie sind Ideen für die weitere Entwicklung und noch kein buchbares Leistungsversprechen.",
          "Durchführung, Partner, Termine und Konditionen werden vor einer Veröffentlichung geprüft und konkretisiert.",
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
    lead: "Großer Veranstaltungsraum, markanter Barbereich, vorhandene Küchenfläche und ein ergänzender Hof – echte Einblicke in den heutigen Zustand der Location.",
    description:
      "Räume des Kaffeehaus Meuschau: Veranstaltungsraum, Barbereich, Küchenfläche und Hof für Seminare und Feiern.",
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
          "Der große Raum lässt unterschiedliche Tischanordnungen für Schulung, Workshop, gemeinsames Essen oder Feier erkennen. Der feste Barbereich bildet einen zweiten atmosphärischen Mittelpunkt für Empfang, Pause und Austausch.",
          "Der bestätigte Orientierungsrahmen liegt bei 60 bis 75 Personen im Innenbereich. Die genaue Kapazität hängt von Bestuhlung und Veranstaltungsart ab und wird vor der Buchung abgestimmt.",
        ],
        bullets: [
          "Großer, zusammenhängender Veranstaltungsraum",
          "Markanter Barbereich mit Sitzplätzen",
          "Verschiedene Tischordnungen als Planungsoption",
          "Persönliche Besichtigung vor der Veranstaltung",
        ],
        image: "/images/barraum.jpg",
        imageAlt: "Barbereich mit Sitzplätzen",
      },
      {
        eyebrow: "Küche & Hof",
        title: "Zusätzliche Bereiche erweitern die Möglichkeiten.",
        body: [
          "Eine Küchenfläche und ein Hofbereich sind vorhanden und auf den aktuellen Fotografien nachvollziehbar. Der Hof kann Innen- und Außenbereich atmosphärisch verbinden; seine konkrete Nutzung und Kapazität werden noch festgelegt.",
          "Ob Küche oder Bar durch Veranstalter, Caterer oder ausschließlich durch den Betrieb genutzt werden dürfen, ist noch offen. Deshalb verspricht die Website bewusst keine Selbstversorgung oder bestimmte Cateringform.",
        ],
        image: "/images/hofbereich.jpg",
        imageAlt: "Hofbereich mit Tischen und Sonnenschirm",
      },
      {
        eyebrow: "Ausstattung",
        title: "Was Sie benötigen, klären wir vorab.",
        body: [
          "Für eine seriöse Veranstaltungsplanung werden Bestuhlung, Präsentationstechnik, WLAN, Ton, Beleuchtung und Barrierefreiheit einzeln geprüft. Diese Ausstattung ist auf dem aktuellen Projektstand noch nicht vollständig bestätigt.",
          "Nennen Sie die Anforderungen bereits in Ihrer Anfrage. So kann im nächsten Schritt klar beantwortet werden, was vorhanden ist und welche Ergänzungen organisiert werden müssten.",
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
    eyebrow: "Transparent vorbereitet",
    title: "Ein passendes Angebot statt unklarer Pauschalen.",
    lead: "Mietpreise und Leistungsbausteine werden derzeit entwickelt. Bis alle Rahmenbedingungen feststehen, entsteht das Angebot aus dem tatsächlichen Bedarf Ihrer Veranstaltung.",
    description: "Geplante Preis- und Paketstruktur für das Kaffeehaus Meuschau.",
    heroImage: "/images/bar-detail.jpg",
    heroAlt: "Detail des Barbereichs im Kaffeehaus Meuschau",
    sections: [
      {
        eyebrow: "Künftige Bausteine",
        title: "Klar vergleichen, individuell kombinieren.",
        body: [
          "Eine spätere Paketstruktur soll Raum, Dauer, Personenzahl und bestätigte Zusatzleistungen nachvollziehbar zusammenführen. So wird sichtbar, welche Leistungen enthalten sind und welche Optionen zusätzlich gewählt werden können.",
        ],
        bullets: [
          "Nutzungsbereich und Veranstaltungsdauer",
          "Personenzahl und gewünschte Tischordnung",
          "Aufbau, Abbau und mögliche Zusatzzeiten",
          "Getränke und Catering nach finaler Freigabe",
          "Reinigung und weitere bestätigte Leistungen",
        ],
        status: "draft",
      },
      {
        eyebrow: "Heute",
        title: "Noch keine veröffentlichten Preise.",
        body: [
          "Bis Leistungen, Verantwortlichkeiten und Betriebsabläufe geklärt sind, werden bewusst keine Beispielpreise veröffentlicht. Ein zu früher Betrag wäre weder belastbar noch fair vergleichbar.",
          "Für eine erste Einschätzung helfen Wunschtermin, Anlass, Gästezahl, Dauer und besondere Anforderungen. Auf dieser Grundlage kann später ein transparentes Angebot erstellt werden.",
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
