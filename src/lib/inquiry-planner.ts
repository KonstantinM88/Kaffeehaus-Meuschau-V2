import {
  cateringOptions,
  courtyardOptions,
  durationOptions,
  emptyInquiryPlanningSelection,
  occasionOptions,
  technologyOptions,
  type InquiryPlanningSelection,
} from "@/content/inquiry";

function isOption<T extends readonly string[]>(
  options: T,
  value: string | null
): value is T[number] {
  return value !== null && (options as readonly string[]).includes(value);
}

function isDateValue(value: string | null): value is string {
  return value !== null && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

function isGuestValue(value: string | null): value is string {
  if (value === null || !/^[1-9]\d*$/.test(value)) return false;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed > 0;
}

export function createInquiryHref(selection: InquiryPlanningSelection) {
  const params = new URLSearchParams({ source: "eventplaner" });

  if (selection.occasion) params.set("occasion", selection.occasion);
  if (selection.date) params.set("date", selection.date);
  if (selection.duration) params.set("duration", selection.duration);
  if (selection.guests) params.set("guests", selection.guests);
  for (const technology of selection.technology) params.append("technology", technology);
  if (selection.catering) params.set("catering", selection.catering);
  if (selection.courtyard) params.set("courtyard", selection.courtyard);

  return `/anfrage?${params.toString()}#anfrageformular`;
}

export function parseInquiryPlannerParams(params: Pick<URLSearchParams, "get" | "getAll">) {
  const occasion = params.get("occasion");
  const date = params.get("date");
  const duration = params.get("duration");
  const guests = params.get("guests");
  const catering = params.get("catering");
  const courtyard = params.get("courtyard");
  const technology = Array.from(new Set(params.getAll("technology"))).filter((value) =>
    isOption(technologyOptions, value)
  );

  const selection: InquiryPlanningSelection = {
    ...emptyInquiryPlanningSelection,
    occasion: isOption(occasionOptions, occasion) ? occasion : "",
    date: isDateValue(date) ? date : "",
    duration: isOption(durationOptions, duration) ? duration : "",
    guests: isGuestValue(guests) ? guests : "",
    technology,
    catering: isOption(cateringOptions, catering) ? catering : "",
    courtyard: isOption(courtyardOptions, courtyard) ? courtyard : "",
  };

  return {
    selection,
    fromEventPlanner: params.get("source") === "eventplaner",
  };
}

export function formatInquiryDate(value: string) {
  if (!isDateValue(value)) return "Noch offen";
  const [year, month, day] = value.split("-");
  return `${day}.${month}.${year}`;
}
