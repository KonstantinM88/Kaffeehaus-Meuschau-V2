import type { CafeMenu } from "@/content/types";

export const menuPageSlug = "speisekarte";

export const menuPageCopy = {
  title: "Eine kleine Karte.",
  accent: "Viel Zeit zum Genießen.",
  eyebrow: "Wochenendcafé · Frühjahr 2027",
  lead: "Frühstück, Brunch und ausgewählte herzhafte Gerichte begleiten entspannte Wochenenden im Kaffeehaus Meuschau. Für Seminare und Feiern entsteht zusätzlich ein individuell planbares Verpflegungsangebot.",
  description:
    "Vorläufige Wochenendkarte des Kaffeehaus Meuschau mit Frühstück, Brunch, kleinen Gerichten sowie Angeboten für Seminare und Feiern.",
  heroAlt: "Beispielabbildung eines herzhaften Frühstücks",
  heroCaption: "Herzhafter Auftakt für das Wochenende",
  heroNote: "Die Karte wird bis zum Betriebsstart weiterentwickelt und saisonal ergänzt.",
  introEyebrow: "Kleine Wochenendkarte",
  introTitle: "Herzhaft, unkompliziert und gemeinsam genossen.",
  introText:
    "Die erste Auswahl verbindet Frühstücksklassiker mit warmen Kleinigkeiten. Kaffee, Kuchen und wechselnde süße Angebote ergänzen die Karte tagesaktuell.",
  buffetEyebrow: "Für Seminare & Feiern",
  buffetTitle: "Verpflegung, die zum Anlass passt.",
  buffetText:
    "Neben der Wochenendkarte planen wir Pausenverpflegung und Buffets passend zu Ihrem Veranstaltungsformat. Die konkrete Auswahl entsteht im persönlichen Gespräch.",
  buffetFormats: [
    {
      title: "Kaffeepause",
      text: "Kaffee, kleine süße Begleiter und eine Pause, die sich passend in den Seminartag einfügt.",
    },
    {
      title: "Herzhafter Empfang",
      text: "Kleine Gerichte und unkomplizierte Häppchen für Ankommen, Austausch und kurze Pausen.",
    },
    {
      title: "Individuelles Buffet",
      text: "Umfang, Ablauf und Auswahl werden passend zu Anlass, Gästezahl und gewünschtem Rahmen geplant.",
    },
  ],
  ctaTitle: "Welche Verpflegung passt zu Ihrem Anlass?",
  ctaText:
    "Teilen Sie uns Gästezahl, Tagesablauf und Wünsche mit. Wir besprechen die passende Lösung persönlich mit Ihnen.",
};

export const cafeMenu: CafeMenu = {
  categories: [
    {
      id: "fruehstueck-brunch",
      label: "Frühstück & Brunch",
      description: "Herzhafte Klassiker für einen entspannten Start ins Wochenende.",
    },
    {
      id: "kleine-gerichte",
      label: "Kleine Gerichte",
      description: "Warme Kleinigkeiten für den Hunger zwischendurch.",
    },
    {
      id: "zum-teilen",
      label: "Zum Teilen",
      description: "Unkomplizierter Genuss für den gemeinsamen Tisch.",
    },
  ],
  items: [
    {
      id: "bauernfruehstueck",
      categoryId: "fruehstueck-brunch",
      tag: "Frühstück",
      name: "Bauernfrühstück",
      description: "Serviert mit Rohkostsalat und Gewürzgurke.",
      price: "12,50 €",
      imageDesktop: "/menu-media/bauernfruehstueck-1024.webp",
      imageMobile: "/menu-media/bauernfruehstueck-640.webp",
      video: "/menu-media/bauernfruehstueck.webm",
    },
    {
      id: "strammer-max",
      categoryId: "fruehstueck-brunch",
      tag: "Frühstück",
      name: "Strammer Max",
      description: "Schwarzbrot mit Schinken, zwei Spiegeleiern, Rohkostsalat und Gewürzgurke.",
      price: "9,50 €",
      imageDesktop: "/menu-media/strammer-max-1024.webp",
      imageMobile: "/menu-media/strammer-max-640.webp",
      video: "/menu-media/strammer-max.webm",
    },
    {
      id: "soljanka",
      categoryId: "kleine-gerichte",
      tag: "Warm & herzhaft",
      name: "Soljanka nach Art des Hauses",
      description: "Kräftig, würzig und mit Brot serviert.",
      price: "7,50 €",
      imageDesktop: "/menu-media/soljanka-1024.webp",
      imageMobile: "/menu-media/soljanka-640.webp",
      video: "/menu-media/soljanka.webm",
    },
    {
      id: "brezelknusper-obazda",
      categoryId: "kleine-gerichte",
      tag: "Kleine Gerichte",
      name: "Brezelknusper mit Obazda",
      description: "Warme Laugenbissen mit cremigem Bierkäse-Dip und roten Zwiebeln.",
      price: "6,90 €",
      imageDesktop: "/menu-media/brezelknusper-obazda-1024.webp",
      imageMobile: "/menu-media/brezelknusper-obazda-640.webp",
      video: "/menu-media/brezelknusper-obazda.webm",
    },
    {
      id: "paprika-kartoffelecken",
      categoryId: "kleine-gerichte",
      tag: "Kleine Gerichte",
      name: "Paprika-Kartoffelecken",
      description: "Knusprige Kartoffelecken mit Rauchpaprika und milder Kräutercreme.",
      price: "7,50 €",
      imageDesktop: "/menu-media/paprika-kartoffelecken-1024.webp",
      imageMobile: "/menu-media/paprika-kartoffelecken-640.webp",
      video: "/menu-media/paprika-kartoffelecken.webm",
    },
    {
      id: "herzhaftes-genussbrett",
      categoryId: "zum-teilen",
      tag: "Zum Teilen",
      name: "Herzhaftes Genussbrett",
      description: "Kaminwurst, Käsewürfel, Gewürzgurken und kräftiges Landbrot.",
      price: "12,90 €",
      imageDesktop: "/menu-media/bierbrett-neue-liebe-1024.webp",
      imageMobile: "/menu-media/bierbrett-neue-liebe-640.webp",
      video: "/menu-media/bierbrett-neue-liebe.webm",
    },
  ],
  priceNote:
    "Vorläufige Auswahl für die Konzeptphase. Gerichte und Preise können bis zum Betriebsstart angepasst werden.",
};
