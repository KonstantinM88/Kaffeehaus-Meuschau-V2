import { spawnSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = path.join(projectRoot, "artifacts");
const outputPath = path.join(outputDirectory, "lighthouse-home.json");
const lighthouseCli = path.join(projectRoot, "node_modules", "lighthouse", "cli", "index.js");
const targetUrl = process.env.LIGHTHOUSE_URL ?? "http://127.0.0.1:3100/";

mkdirSync(outputDirectory, { recursive: true });

const executablePath = chromium.executablePath();
const environment = { ...process.env };

if (process.platform === "win32") {
  environment.PATH = `C:\\Windows\\System32;${environment.PATH ?? ""}`;
}

const result = spawnSync(
  process.execPath,
  [
    lighthouseCli,
    targetUrl,
    "--only-categories=performance,accessibility,best-practices,seo",
    "--output=json",
    `--output-path=${outputPath}`,
    `--chrome-path=${executablePath}`,
    "--chrome-flags=--headless=new --no-sandbox --disable-gpu",
    "--quiet",
  ],
  { cwd: projectRoot, env: environment, stdio: "inherit" }
);

if (result.error) {
  throw result.error;
}

process.exit(result.status ?? 1);
