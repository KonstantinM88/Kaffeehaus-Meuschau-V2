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

  it("does not invent menu prices", async () => {
    const menu = await localContentRepository.getMenu();
    expect(JSON.stringify(menu)).not.toMatch(/€|EUR|price/i);
  });
});
