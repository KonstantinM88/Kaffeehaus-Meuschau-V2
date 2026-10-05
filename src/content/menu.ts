import type { MenuCategory } from "@/content/types";

export const menuCategories: MenuCategory[] = [
  {
    id: "fruehstueck",
    title: "Frühstück",
    kicker: "Wochenende",
    description:
      "Ein entspannter Start in den Tag ist als Teil des Wochenendkonzepts vorgesehen. Umfang, Zeiten und Preise entstehen derzeit.",
    ideas: ["Frühstück am Wochenende", "Angebot in Planung", "Veröffentlichung vor Eröffnung"],
  },
  {
    id: "kaffee",
    title: "Kaffee & Heißgetränke",
    kicker: "Zeit für Begegnung",
    description:
      "Kaffee soll das Wochenende und ausgewählte Veranstaltungen begleiten. Die konkrete Karte wird gemeinsam mit dem Betrieb entwickelt.",
    ideas: ["Kaffee", "Heißgetränke", "Saisonale Ergänzungen"],
  },
  {
    id: "kuchen",
    title: "Kuchen & Süßes",
    kicker: "Kleine Auszeit",
    description:
      "Kuchen und süße Angebote sind geplant, werden im Demo aber bewusst nicht als bereits feststehende Speisekarte dargestellt.",
    ideas: [
      "Kuchenangebot in Abstimmung",
      "Keine erfundenen Preise",
      "Aktuelle Auswahl später online",
    ],
  },
];
