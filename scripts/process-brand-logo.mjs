import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const sourcePath = process.argv[2];

if (!sourcePath) {
  throw new Error("Usage: node scripts/process-brand-logo.mjs <source-image>");
}

const projectRoot = path.resolve(import.meta.dirname, "..");
const brandDirectory = path.join(projectRoot, "public", "images", "brand");
const iconDirectory = path.join(projectRoot, "public", "icons");

await Promise.all([
  mkdir(brandDirectory, { recursive: true }),
  mkdir(iconDirectory, { recursive: true }),
]);

const trimmedLogo = await sharp(sourcePath)
  .flatten({ background: "#000000" })
  .trim({ background: "#000000", threshold: 8 })
  .toBuffer();

const webpVariants = [
  { width: 480, height: 304 },
  { width: 768, height: 486 },
  { width: 1200, height: 760 },
];

for (const variant of webpVariants) {
  await sharp(trimmedLogo)
    .resize(variant.width, variant.height, {
      fit: "contain",
      background: "#000000",
      withoutEnlargement: false,
    })
    .webp({ quality: 90, effort: 6, smartSubsample: true })
    .toFile(path.join(brandDirectory, `km-logo-${variant.width}.webp`));
}

async function createSquareIcon(size, outputPath, insetRatio = 0.86) {
  const inset = Math.round(size * insetRatio);
  const paddingStart = Math.floor((size - inset) / 2);
  const paddingEnd = size - inset - paddingStart;

  await sharp(trimmedLogo)
    .resize(inset, inset, { fit: "contain", background: "#000000" })
    .extend({
      top: paddingStart,
      bottom: paddingEnd,
      left: paddingStart,
      right: paddingEnd,
      background: "#000000",
    })
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toFile(outputPath);
}

await Promise.all([
  createSquareIcon(32, path.join(iconDirectory, "favicon-32.png")),
  createSquareIcon(180, path.join(projectRoot, "src", "app", "apple-icon.png")),
  createSquareIcon(192, path.join(iconDirectory, "icon-192.png")),
  createSquareIcon(512, path.join(iconDirectory, "icon-512.png")),
  createSquareIcon(512, path.join(iconDirectory, "icon-maskable-512.png"), 0.7),
  createSquareIcon(512, path.join(projectRoot, "src", "app", "icon.png")),
]);
