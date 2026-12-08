import type { NavigationItem } from "@/content/types";

export const siteConfig = {
  name: "Kaffeehaus Meuschau",
  claim: "Seminare. Feiern. Genuss.",
  description:
    "Kaffeehaus Meuschau – Seminar- und Eventlocation in Merseburg-Meuschau für Schulungen, Workshops, Firmenveranstaltungen und private Feiern ab Frühjahr 2027.",
  email: "info@kaffeehaus-meuschau.de",
  plannedOpening: "Frühjahr 2027",
  eventStart: "Veranstaltungen ab Frühjahr 2027",
  capacity: "60–75 Personen",
  region: "Merseburg-Meuschau",
} as const;

export const mainNavigation: NavigationItem[] = [
  { href: "/seminare-tagungen", label: "Seminare" },
  { href: "/feiern-events", label: "Feiern" },
  { href: "/raeume-ausstattung", label: "Räume" },
  { href: "/wochenendcafe", label: "Café" },
  { href: "/speisekarte", label: "Menü" },
  { href: "/galerie", label: "Galerie" },
  { href: "/preise-pakete", label: "Preise & Pakete" },
  { href: "/news", label: "Aktuelles" },
];

export const footerNavigation: NavigationItem[] = [
  ...mainNavigation,
  { href: "/faq", label: "FAQ" },
];
