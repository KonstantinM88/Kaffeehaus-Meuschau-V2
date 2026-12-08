import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("home presents the event-first positioning without overflow", async ({ page }, testInfo) => {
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
  const courtyardPosition = await page
    .locator(".gallery-teaser figure.is-courtyard img")
    .evaluate((element) => getComputedStyle(element).objectPosition);
  expect(courtyardPosition).toBe(testInfo.project.name === "desktop" ? "50% 100%" : "50% 50%");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth
  );
  expect(overflow).toBe(false);
});

test("event planner transfers qualified details into the inquiry", async ({ page }) => {
  await page.goto("/");
  const planner = page.locator(".home-event-planner");
  await expect(planner.getByRole("heading", { name: /Veranstaltung nimmt Form an/ })).toBeVisible();

  await planner.getByLabel("Anlass *").selectOption({ label: "Seminar / Schulung" });
  await planner.getByLabel("Wunschtermin").fill("2027-05-12");
  await planner.getByRole("button", { name: /Weiter/ }).click();

  await planner.getByLabel("Gewünschte Dauer *").selectOption({ label: "Ganzer Tag" });
  await planner.getByLabel("Personenzahl *").fill("35");
  await planner.getByRole("button", { name: /Weiter/ }).click();

  await planner.getByLabel("Verpflegung *").selectOption({ label: "Getränke / Pausenverpflegung" });
  await planner.getByLabel("Hofbereich *").selectOption({ label: "Noch offen / wetterabhängig" });
  await planner.getByLabel("WLAN").check();

  const plannerSummary = planner.locator(".event-planner-summary");
  await expect(plannerSummary).toContainText("Seminar / Schulung");
  await expect(plannerSummary).toContainText("35 Personen");
  await expect(plannerSummary).toContainText("WLAN");

  await planner.getByRole("link", { name: /Anfrage übernehmen/ }).click();
  await page.waitForURL(/\/anfrage\?.*source=eventplaner.*#anfrageformular/);

  await expect(page.getByText("Ihre Planung wurde übernommen")).toBeVisible();
  await expect(page.getByLabel("Anlass *")).toHaveValue("Seminar / Schulung");
  await expect(page.getByLabel("Wunschtermin")).toHaveValue("2027-05-12");
  await expect(page.getByLabel("Gewünschte Dauer *")).toHaveValue("Ganzer Tag");
  await expect(page.getByLabel("Personenzahl *")).toHaveValue("35");
  await expect(page.getByLabel("WLAN")).toBeChecked();
  await expect(page.getByLabel("Verpflegungswunsch *")).toHaveValue("Getränke / Pausenverpflegung");
  await expect(page.getByLabel("Hofbereich *")).toHaveValue("Noch offen / wetterabhängig");

  const formSummary = page.locator(".inquiry-live-summary");
  await expect(formSummary).toContainText("Seminar / Schulung");
  await expect(formSummary).toContainText("12.05.2027");
  await expect(formSummary).toContainText("35 Personen");
});

test("event planner keeps its hierarchy across responsive breakpoints", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "The viewport matrix runs once in Chromium.");

  for (const width of [320, 390, 768, 1024, 1180, 1181, 1366, 1920]) {
    await page.setViewportSize({ width, height: width === 1366 ? 768 : 900 });
    await page.goto(`/?viewport=${width}#eventplaner`);
    await page.waitForTimeout(400);

    const layout = await page.evaluate(() => {
      const header = document.querySelector<HTMLElement>(".site-header");
      const plannerRoot = document.querySelector<HTMLElement>("#eventplaner");
      const panel = document.querySelector<HTMLElement>(".event-planner-panel");
      const summary = document.querySelector<HTMLElement>(".event-planner-summary");
      const fieldControls = [
        ...document.querySelectorAll<HTMLElement>(
          ".event-planner-fields > label > input, .event-planner-fields > label > select"
        ),
      ]
        .slice(0, 2)
        .map((control) => control.getBoundingClientRect());

      if (!header || !plannerRoot || !panel || !summary) {
        throw new Error("Event planner layout nodes are missing.");
      }

      const plannerRect = plannerRoot.getBoundingClientRect();
      const panelRect = panel.getBoundingClientRect();
      const summaryRect = summary.getBoundingClientRect();

      return {
        viewportWidth: window.innerWidth,
        documentWidth: document.documentElement.scrollWidth,
        headerHeight: header.getBoundingClientRect().height,
        plannerTop: plannerRect.top,
        plannerLeft: plannerRect.left,
        plannerRight: plannerRect.right,
        panelBottom: panelRect.bottom,
        panelTop: panelRect.top,
        summaryLeft: summaryRect.left,
        summaryTop: summaryRect.top,
        fieldControlTops: fieldControls.map((control) => control.top),
        fieldControlHeights: fieldControls.map((control) => control.height),
      };
    });

    expect(layout.documentWidth).toBeLessThanOrEqual(layout.viewportWidth);
    expect(layout.plannerLeft).toBeGreaterThanOrEqual(0);
    expect(layout.plannerRight).toBeLessThanOrEqual(layout.viewportWidth);
    expect(layout.plannerTop).toBeGreaterThanOrEqual(layout.headerHeight + 16);

    if (width <= 1180) {
      expect(layout.summaryTop).toBeGreaterThanOrEqual(layout.panelBottom - 1);
    } else {
      expect(Math.abs(layout.summaryTop - layout.panelTop)).toBeLessThanOrEqual(1);
      expect(layout.summaryLeft).toBeGreaterThan(layout.plannerLeft);
    }

    if (width > 760) {
      expect(Math.abs(layout.fieldControlTops[0] - layout.fieldControlTops[1])).toBeLessThanOrEqual(
        1
      );
      expect(
        Math.abs(layout.fieldControlHeights[0] - layout.fieldControlHeights[1])
      ).toBeLessThanOrEqual(1);
    }
  }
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

test("featured news keeps its cover separate from the article text", async ({ page }) => {
  await page.goto("/news");
  const card = page.locator("main article").first();
  const cover = card.locator("figure");
  test.skip((await cover.count()) === 0, "Requires a published news article with a cover.");
  await expect(cover.getByRole("img")).toBeVisible();

  const layout = await card.evaluate((element) => {
    const coverBounds = element.querySelector("figure")!.getBoundingClientRect();
    const copyBounds = element.querySelector("h2")!.parentElement!.getBoundingClientRect();
    const horizontalOverlap =
      Math.min(coverBounds.right, copyBounds.right) - Math.max(coverBounds.left, copyBounds.left);
    const verticalOverlap =
      Math.min(coverBounds.bottom, copyBounds.bottom) - Math.max(coverBounds.top, copyBounds.top);
    return { horizontalOverlap, verticalOverlap };
  });

  expect(layout.horizontalOverlap <= 1 || layout.verticalOverlap <= 1).toBe(true);
  await card.getByRole("link").click();
  await expect(page).toHaveURL(/\/news\/[a-z\d-]+$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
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

test("inquiry submits directly through the local API without opening a mail client", async ({
  page,
}) => {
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
  await page.getByRole("button", { name: /Anfrage absenden/ }).click();
  await expect(page.getByRole("status")).toContainText("erfolgreich geprüft", {
    timeout: 20_000,
  });
  await expect(page.getByRole("link", { name: /E-Mail-Programm öffnen/ })).toHaveCount(0);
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
