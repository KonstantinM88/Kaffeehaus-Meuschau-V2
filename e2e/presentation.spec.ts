import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("home presents the event-first positioning without overflow", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("besondere Begegnungen");
  await expect(page.getByText("60–75 Personen", { exact: true }).first()).toBeVisible();
  await expect(page.locator(".home-hero__facts > div")).toHaveCount(3);
  await expect(page.locator(".home-hero__facts").getByText("Frühjahr 2027")).toBeVisible();
  await expect(page.getByRole("heading", { name: /Mehr als ein Café/ })).toBeVisible();
  await expect(page.locator(".path-card")).toHaveCount(3);
  await expect(page.getByRole("heading", { name: /Kleine Gerichte/ })).toBeVisible();
  await expect(page.locator(".home-menu-preview__card")).toHaveCount(3);
  await expect(page.getByText("Vorläufige Auswahl", { exact: true }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: /Alle Gerichte entdecken/ })).toHaveAttribute(
    "href",
    "/speisekarte"
  );

  await expect(page.locator(".home-menu-preview video")).toHaveCount(0);
  await page.getByRole("button", { name: /Video zu Bauernfrühstück ansehen/ }).click();
  await expect(page.locator(".home-menu-preview video")).toHaveCount(1);
  await expect(
    page.getByRole("button", { name: /Video zu Bauernfrühstück anhalten/ })
  ).toHaveAttribute("aria-pressed", "true");

  await page.getByRole("button", { name: /Video zu Brezelknusper.*ansehen/ }).click();
  await expect(page.locator(".home-menu-preview video")).toHaveCount(1);
  await expect(
    page.getByRole("button", { name: /Video zu Brezelknusper.*anhalten/ })
  ).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("heading", { name: /In drei Schritten/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: /wichtigsten Fragen/ })).toBeVisible();
  await expect(page.locator(".home-faq details")).toHaveCount(4);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth
  );
  expect(overflow).toBe(false);
});

test("menu is transparent about unavailable details", async ({ page }) => {
  await page.goto("/wochenendcafe");
  await expect(page.getByText("Aktuelles Angebot zum Start")).toBeVisible();
  await page.getByRole("tab", { name: /Kuchen & Süßes/ }).click();
  await expect(page.getByRole("heading", { name: "Kuchen & Süßes" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Speisekarte ansehen/ })).toHaveAttribute(
    "href",
    "/speisekarte"
  );
});

test("provisional café menu filters dishes and plays media on demand", async ({
  page,
  request,
}) => {
  await page.goto("/speisekarte");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Eine kleine Karte");
  await expect(page.locator(".cafe-menu-card")).toHaveCount(6);
  await expect(page.getByText("Vorläufige Auswahl", { exact: true })).toBeVisible();

  await page.getByRole("tab", { name: "Kleine Gerichte" }).click();
  await expect(page.locator(".cafe-menu-card")).toHaveCount(3);
  await expect(page.getByRole("heading", { name: "Soljanka nach Art des Hauses" })).toBeVisible();

  const videoButton = page.getByRole("button", { name: /Video zu Soljanka.*ansehen/ });
  await videoButton.click();
  await expect(page.locator(".cafe-menu-card video")).toBeVisible();
  await expect(page.getByRole("button", { name: /Video zu Soljanka.*anhalten/ })).toHaveAttribute(
    "aria-pressed",
    "true"
  );

  for (const path of [
    "/menu-media/bauernfruehstueck-640.webp",
    "/menu-media/bauernfruehstueck-1024.webp",
    "/menu-media/bauernfruehstueck.webm",
  ]) {
    const response = await request.get(path);
    expect(response.ok()).toBe(true);
  }

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth
  );
  expect(overflow).toBe(false);
});

test("responsive KM branding and device icons are available", async ({ page, request }) => {
  await page.goto("/seminare-tagungen");
  const headerLogo = page.locator(".header-brand img");
  await expect(headerLogo).toBeVisible();
  await expect(headerLogo).toHaveAttribute("alt", "Kaffeehaus Meuschau");
  await expect
    .poll(() =>
      headerLogo.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)
    )
    .toBe(true);
  expect(await headerLogo.evaluate((image: HTMLImageElement) => image.currentSrc)).toContain(
    "/images/brand/kaffeehaus-meuschau-header-logo-"
  );

  const logo = page.locator(".editorial-section__brand-art img").first();
  await expect(logo).toBeVisible();
  await expect
    .poll(() =>
      logo.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)
    )
    .toBe(true);
  const viewportWidth = page.viewportSize()?.width ?? 1200;
  const expectedWidth = viewportWidth <= 520 ? 480 : viewportWidth <= 900 ? 768 : 1200;
  expect(await logo.evaluate((image: HTMLImageElement) => image.currentSrc)).toContain(
    `/images/brand/km-logo-${expectedWidth}.webp`
  );

  for (const path of [
    "/icons/favicon-32.png",
    "/icons/icon-192.png",
    "/icons/icon-512.png",
    "/icons/icon-maskable-512.png",
  ]) {
    const response = await request.get(path);
    expect(response.ok()).toBe(true);
    expect(response.headers()["content-type"]).toContain("image/png");
  }

  for (const path of [
    "/images/brand/kaffeehaus-meuschau-header-logo-480.webp",
    "/images/brand/kaffeehaus-meuschau-header-logo-960.webp",
    "/images/brand/kaffeehaus-meuschau-header-logo-2400.webp",
  ]) {
    const response = await request.get(path);
    expect(response.ok()).toBe(true);
    expect(response.headers()["content-type"]).toContain("image/webp");
  }

  const manifest = await request.get("/manifest.webmanifest");
  expect(await manifest.text()).toContain("icon-maskable-512.png");
});

test("venue visualizations use responsive WebP assets and visible disclosure", async ({
  page,
  request,
}) => {
  const venuePaths = [
    "/images/bar-detail.webp",
    "/images/barraum.webp",
    "/images/hofbereich.webp",
    "/images/kueche.webp",
    "/images/seminarraum-leinwand.webp",
    "/images/seminarraum-tafel.webp",
  ];

  for (const path of venuePaths) {
    const response = await request.get(path);
    expect(response.ok()).toBe(true);
    expect(response.headers()["content-type"]).toContain("image/webp");
  }

  await page.goto("/galerie");
  await expect(page.getByText("Visualisierte Einblicke")).toBeVisible();
  await expect(page.getByText("Visualisierung", { exact: true })).toHaveCount(7);

  const galleryImages = page.locator(".gallery-card img");
  await expect(galleryImages).toHaveCount(6);
  for (const image of await galleryImages.all()) {
    await expect(image).toHaveAttribute("sizes", "(max-width: 760px) 100vw, 50vw");
    await expect
      .poll(() =>
        image.evaluate(
          (element: HTMLImageElement) =>
            element.complete && element.naturalWidth > 0 && element.currentSrc.includes(".webp")
        )
      )
      .toBe(true);
  }
});

test("inquiry collects the event requirements and prepares an e-mail", async ({ page }) => {
  await page.goto("/anfrage");
  await page.getByLabel("Anlass *").selectOption({ label: "Seminar / Schulung" });
  await page.getByLabel("Wunschtermin").fill("2027-05-12");
  await page.getByLabel("Gewünschte Dauer *").selectOption({ label: "Ganzer Tag" });
  await page.getByLabel("Personenzahl *").fill("35");
  await page.getByLabel("WLAN").check();
  await page
    .getByLabel("Verpflegungswunsch *")
    .selectOption({ label: "Getränke / Pausenverpflegung" });
  await page.getByLabel("Hofbereich *").selectOption({ label: "Noch offen / wetterabhängig" });
  await page.getByLabel("Name *").fill("Max Beispiel");
  await page.getByLabel("E-Mail *").fill("max@example.test");
  await page.getByLabel(/Was dürfen wir/).fill("Wir planen eine interne Schulung im Frühjahr.");
  await page.getByLabel(/Ich stimme zu/).check();
  await page.getByRole("button", { name: /Anfrage vorbereiten/ }).click();
  await expect(page.getByRole("status")).toContainText("E-Mail-Programm", { timeout: 20_000 });
  await expect(page.getByRole("link", { name: /E-Mail-Programm öffnen/ })).toHaveAttribute(
    "href",
    /^mailto:/
  );
});

test("representative pages have no serious accessibility violations", async ({ page }) => {
  for (const path of ["/", "/seminare-tagungen", "/wochenendcafe", "/speisekarte", "/anfrage"]) {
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
