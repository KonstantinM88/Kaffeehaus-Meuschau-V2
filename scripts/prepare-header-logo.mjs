import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const sourcePath = process.argv[2];

if (!sourcePath) {
  throw new Error("Usage: node scripts/prepare-header-logo.mjs <source-image>");
}

const projectRoot = path.resolve(import.meta.dirname, "..");
const outputDirectory = path.join(projectRoot, "public", "images", "brand");

await mkdir(outputDirectory, { recursive: true });

const normalizedSource = await sharp(sourcePath)
  .flatten({ background: "#000000" })
  .resize(3840, 1280, { fit: "fill", kernel: sharp.kernel.lanczos3 })
  .sharpen({ sigma: 0.45 })
  .toBuffer();

const webpVariants = [
  { width: 480, height: 160 },
  { width: 960, height: 320 },
  { width: 2400, height: 800 },
];

await Promise.all([
  sharp(normalizedSource)
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toFile(path.join(outputDirectory, "kaffeehaus-meuschau-header-logo-master.png")),
  ...webpVariants.map(({ width, height }) =>
    sharp(normalizedSource)
      .resize(width, height, { fit: "fill", kernel: sharp.kernel.lanczos3 })
      .webp({ quality: 92, effort: 6, smartSubsample: true })
      .toFile(path.join(outputDirectory, `kaffeehaus-meuschau-header-logo-${width}.webp`))
  ),
]);
