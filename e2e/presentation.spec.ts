import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("home presents the event-first positioning without overflow", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("besondere Begegnungen");
  await expect(page.getByText("60–75 Personen", { exact: true }).first()).toBeVisible();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth
  );
  expect(overflow).toBe(false);
});

test("menu is transparent about unavailable details", async ({ page }) => {
  await page.goto("/wochenendcafe");
  await expect(page.getByText("Noch keine veröffentlichte Speisekarte")).toBeVisible();
  await page.getByRole("tab", { name: /Kuchen & Süßes/ }).click();
  await expect(page.getByRole("heading", { name: "Kuchen & Süßes" })).toBeVisible();
});

test("demo inquiry validates and confirms that nothing is sent", async ({ page }) => {
  await page.goto("/anfrage");
  await page.getByLabel("Anlass *").selectOption({ label: "Seminar / Schulung" });
  await page.getByLabel("Personenzahl *").fill("35");
  await page.getByLabel("Name *").fill("Max Beispiel");
  await page.getByLabel("E-Mail *").fill("max@example.test");
  await page.getByLabel(/Was dürfen wir/).fill("Wir planen eine interne Schulung im Frühjahr.");
  await page.getByLabel(/Ich habe verstanden/).check();
  await page.getByRole("button", { name: /Demo-Anfrage prüfen/ }).click();
  await expect(page.getByRole("status")).toContainText("nichts versendet oder gespeichert", {
    timeout: 20_000,
  });
});

test("representative pages have no serious accessibility violations", async ({ page }) => {
  for (const path of ["/", "/seminare-tagungen", "/wochenendcafe", "/anfrage"]) {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag22aa"])
      .analyze();
    expect(
      results.violations.filter((violation) =>
        ["serious", "critical"].includes(violation.impact ?? "")
      )
    ).toEqual([]);
  }
});

test("demo remains crawlable but noindex", async ({ page, request }) => {
  const response = await page.goto("/");
  expect(response?.headers()["x-robots-tag"]).toContain("noindex");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  const websiteJson = await page.locator("#website-structured-data").textContent();
  expect(websiteJson).toContain('"@type":"WebSite"');
  expect(websiteJson).not.toMatch(/address|openingHours|priceRange|telephone/);

  await page.goto("/anfrage");
  const breadcrumbJson = await page.locator("#breadcrumb-structured-data").textContent();
  expect(breadcrumbJson).toContain('"@type":"BreadcrumbList"');
  await expect(page.getByLabel("Personenzahl *")).not.toHaveAttribute("max");

  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Allow: /");
  const sitemap = await request.get("/sitemap.xml");
  expect(await sitemap.text()).not.toContain("<url>");
});
