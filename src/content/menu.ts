import type { MenuCategory } from "@/content/types";

export const menuCategories: MenuCategory[] = [
  {
    id: "fruehstueck",
    title: "Frühstück & Brunch",
    kicker: "Entspannt beginnen",
    description:
      "Frühstück und Brunch laden am Wochenende zu einem entspannten Start in den Tag ein. Aktuelle Termine und Hinweise zur Reservierung veröffentlichen wir rechtzeitig vor dem jeweiligen Wochenende.",
    ideas: [
      "Frühstück am Wochenende",
      "Brunch an ausgewählten Terminen",
      "Aktuelle Zeiten vorab online",
    ],
  },
  {
    id: "kaffee",
    title: "Kaffee & Heißgetränke",
    kicker: "Zeit für Begegnung",
    description:
      "Kaffee und weitere Heißgetränke begleiten das Wochenende ebenso wie ausgewählte Veranstaltungen. Die jeweils verfügbare Auswahl finden Sie in der aktuellen Wochenendkarte.",
    ideas: ["Kaffee und Heißgetränke", "Wechselndes Angebot", "Aktuelle Karte online"],
  },
  {
    id: "kuchen",
    title: "Kuchen & Süßes",
    kicker: "Kleine Auszeit",
    description:
      "Kuchen und süße Angebote machen den Wochenendbesuch komplett. Da die Auswahl wechseln kann, veröffentlichen wir konkrete Sorten und Preise in der aktuellen Karte.",
    ideas: ["Kuchen und süße Angebote", "Wechselnde Auswahl", "Aktuelle Karte online"],
  },
  {
    id: "veranstaltungen",
    title: "Wochenendtermine",
    kicker: "Mehr als Café",
    description:
      "Ausgewählte Veranstaltungen machen das Kaffeehaus am Wochenende zu einem Ort für Begegnung und gemeinsame Erlebnisse. Termine und Teilnahmebedingungen veröffentlichen wir im Veranstaltungskalender.",
    ideas: [
      "Ausgewählte Wochenendveranstaltungen",
      "Termine im Veranstaltungskalender",
      "Informationen vorab auf der Website",
    ],
  },
];
