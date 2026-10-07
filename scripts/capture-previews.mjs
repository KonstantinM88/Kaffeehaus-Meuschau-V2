import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const baseURL = process.env.PREVIEW_URL ?? "http://127.0.0.1:3100";
const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(projectRoot, "artifacts", "previews");

await mkdir(output, { recursive: true });
const browser = await chromium.launch();
const errors = [];

for (const target of [
  { name: "home-desktop", path: "/", width: 1440, height: 1000, fullPage: true },
  { name: "home-mobile", path: "/", width: 390, height: 844, fullPage: true },
  { name: "cafe-desktop", path: "/wochenendcafe", width: 1440, height: 1000, fullPage: true },
  { name: "speisekarte-desktop", path: "/speisekarte", width: 1440, height: 1000, fullPage: true },
  { name: "speisekarte-mobile", path: "/speisekarte", width: 390, height: 844, fullPage: true },
  { name: "anfrage-mobile", path: "/anfrage", width: 390, height: 844, fullPage: true },
]) {
  const page = await browser.newPage({ viewport: { width: target.width, height: target.height } });
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`${target.name}: ${message.text()}`);
  });
  await page.goto(`${baseURL}${target.path}`, { waitUntil: "networkidle" });
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth
  );
  if (overflow) errors.push(`${target.name}: horizontal overflow`);
  await page.screenshot({ path: `${output}/${target.name}.png`, fullPage: target.fullPage });
  await page.close();
}

await browser.close();
if (errors.length) {
  throw new Error(errors.join("\n"));
}
console.log("Captured 6 previews in artifacts/previews");
