export const occasionOptions = [
  "Seminar / Schulung",
  "Workshop / Meeting",
  "Private Feier",
  "Firmenveranstaltung",
  "Vereins- / Bildungsveranstaltung",
  "Sonstiger Anlass",
] as const;

export const durationOptions = [
  "Bis 4 Stunden",
  "Halber Tag",
  "Ganzer Tag",
  "Abendveranstaltung",
  "Noch offen",
] as const;

export const technologyOptions = [
  "Präsentation / Beamer",
  "WLAN",
  "Ton / Mikrofon",
  "Beleuchtung",
  "Keine besondere Technik",
] as const;

export const cateringOptions = [
  "Getränke / Pausenverpflegung",
  "Frühstück / Brunch",
  "Catering für die Veranstaltung",
  "Eigene Verpflegung anfragen",
  "Noch offen",
] as const;

export const courtyardOptions = [
  "Hofbereich gewünscht",
  "Nicht erforderlich",
  "Noch offen / wetterabhängig",
] as const;

export type OccasionOption = (typeof occasionOptions)[number];
export type DurationOption = (typeof durationOptions)[number];
export type TechnologyOption = (typeof technologyOptions)[number];
export type CateringOption = (typeof cateringOptions)[number];
export type CourtyardOption = (typeof courtyardOptions)[number];

export interface InquiryPlanningSelection {
  occasion: OccasionOption | "";
  date: string;
  duration: DurationOption | "";
  guests: string;
  technology: TechnologyOption[];
  catering: CateringOption | "";
  courtyard: CourtyardOption | "";
}

export const emptyInquiryPlanningSelection: InquiryPlanningSelection = {
  occasion: "",
  date: "",
  duration: "",
  guests: "",
  technology: [],
  catering: "",
  courtyard: "",
};
