import { describe, expect, it } from "vitest";
import type { InquiryPlanningSelection } from "@/content/inquiry";
import { createInquiryHref, parseInquiryPlannerParams } from "@/lib/inquiry-planner";
import { localContentRepository } from "@/lib/local-content-repository";

describe("local content repository", () => {
  it("exposes the required editorial pages", async () => {
    const pages = await localContentRepository.getPages();
    expect(pages.map((page) => page.slug)).toEqual(
      expect.arrayContaining([
        "seminare-tagungen",
        "feiern-events",
        "raeume-ausstattung",
        "preise-pakete",
      ])
    );
  });

  it("keeps the general Wochenendcafé overview price-free", async () => {
    const menu = await localContentRepository.getMenu();
    expect(JSON.stringify(menu)).not.toMatch(/€|EUR|price/i);
  });

  it("exposes the sourced provisional café menu through the repository", async () => {
    const menu = await localContentRepository.getCafeMenu();
    expect(menu.categories).toHaveLength(3);
    expect(menu.items).toHaveLength(6);
    expect(menu.items.every((item) => item.price.endsWith("€"))).toBe(true);
    expect(menu.items.every((item) => item.video.endsWith(".webm"))).toBe(true);
    expect(menu.priceNote).toContain("Vorläufige Auswahl");
  });
});

describe("event planner handoff", () => {
  it("round-trips approved planning values through the inquiry URL", () => {
    const selection: InquiryPlanningSelection = {
      occasion: "Seminar / Schulung",
      date: "2027-05-12",
      duration: "Ganzer Tag",
      guests: "35",
      technology: ["WLAN", "Präsentation / Beamer"],
      catering: "Getränke / Pausenverpflegung",
      courtyard: "Noch offen / wetterabhängig",
    };

    const url = new URL(createInquiryHref(selection), "https://example.test");
    const parsed = parseInquiryPlannerParams(url.searchParams);

    expect(url.pathname).toBe("/anfrage");
    expect(url.hash).toBe("#anfrageformular");
    expect(parsed.fromEventPlanner).toBe(true);
    expect(parsed.selection).toEqual(selection);
  });

  it("drops unknown or malformed values from planner parameters", () => {
    const params = new URLSearchParams({
      source: "eventplaner",
      occasion: "Fiktiver Anlass",
      date: "morgen",
      duration: "Unbegrenzt",
      guests: "0",
      technology: "Unbekannte Technik",
      catering: "Garantiertes Buffet",
      courtyard: "Immer verfügbar",
    });

    const parsed = parseInquiryPlannerParams(params);

    expect(parsed.selection).toEqual({
      occasion: "",
      date: "",
      duration: "",
      guests: "",
      technology: [],
      catering: "",
      courtyard: "",
    });
  });
});
