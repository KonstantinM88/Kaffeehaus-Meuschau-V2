import { describe, expect, it } from "vitest";
import {
  createBreadcrumbStructuredData,
  createWebsiteStructuredData,
} from "@/components/seo/structured-data";

describe("structured data", () => {
  it("publishes only safe website and navigation entities", () => {
    const data = createWebsiteStructuredData("https://demo.example/");
    const serialized = JSON.stringify(data);

    expect(data["@graph"][0]).toMatchObject({
      "@type": "WebSite",
      url: "https://demo.example/",
      inLanguage: "de-DE",
    });
    expect(data["@graph"][1]).toMatchObject({ "@type": "ItemList" });
    expect(serialized).not.toMatch(/address|openingHours|priceRange|telephone/);
  });

  it("creates an absolute breadcrumb trail", () => {
    const data = createBreadcrumbStructuredData(
      { name: "Galerie", path: "/galerie" },
      "https://demo.example/"
    );

    expect(data.itemListElement).toEqual([
      {
        "@type": "ListItem",
        position: 1,
        name: "Startseite",
        item: "https://demo.example/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Galerie",
        item: "https://demo.example/galerie",
      },
    ]);
  });
});
