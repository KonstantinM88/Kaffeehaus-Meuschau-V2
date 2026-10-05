import type { MenuCategory } from "@/content/types";

export const menuCategories: MenuCategory[] = [
  {
    id: "fruehstueck",
    title: "Frühstück & Brunch",
    kicker: "Entspannt beginnen",
    description:
      "Frühstück und Brunch sind als Teil des Wochenendkonzepts vorgesehen. Welche Varianten angeboten werden, an welchen Tagen sie verfügbar sind und ob eine Reservierung nötig ist, wird noch ausgearbeitet.",
    ideas: [
      "Frühstück am Wochenende geplant",
      "Brunch-Idee in Prüfung",
      "Zeiten und Reservierung folgen",
    ],
  },
  {
    id: "kaffee",
    title: "Kaffee & Heißgetränke",
    kicker: "Zeit für Begegnung",
    description:
      "Kaffee und weitere Heißgetränke sollen das Wochenende und ausgewählte Veranstaltungen begleiten. Die konkrete Auswahl wird passend zum späteren Betrieb entwickelt.",
    ideas: [
      "Kaffee und Heißgetränke",
      "Auswahl noch in Abstimmung",
      "Aktuelle Karte später online",
    ],
  },
  {
    id: "kuchen",
    title: "Kuchen & Süßes",
    kicker: "Kleine Auszeit",
    description:
      "Kuchen und süße Angebote sind geplant. Die Präsentation zeigt bewusst noch keine konkreten Sorten, Herkunftsangaben oder Preise, solange diese nicht feststehen.",
    ideas: [
      "Kuchenangebot in Abstimmung",
      "Keine erfundenen Preise",
      "Aktuelle Auswahl später online",
    ],
  },
  {
    id: "veranstaltungen",
    title: "Wochenendtermine",
    kicker: "Mehr als Café",
    description:
      "Im Grundkonzept sind auch ausgewählte Veranstaltungen am Wochenende vorgesehen. Formate, Termine und Teilnahmebedingungen werden erst nach der betrieblichen Planung veröffentlicht.",
    ideas: [
      "Ausgewählte Veranstaltungen als Konzept",
      "Termine später im Kalender",
      "Informationen vorab auf der Website",
    ],
  },
];
