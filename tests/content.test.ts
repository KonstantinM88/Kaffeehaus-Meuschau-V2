import { describe, expect, it } from "vitest";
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
