import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = path.join(root, "public", "shooting-dec-2026-temp");
const outDir = path.join(root, "public", "campaign");

/** @type {{ out: string; src: string; width: number }[]} */
const assets = [
  { out: "hero-homme.jpg", src: "FAUCONOIR 2.jpg", width: 2400 },
  { out: "discipline-homme.jpg", src: "FAUCONOIR 4.jpg", width: 2000 },
  { out: "heritage-logo.jpg", src: "FAUCONOIR.jpg", width: 2000 },
  { out: "heritage-homme.jpg", src: "FAUCONOIR 8.jpg", width: 2000 },
  { out: "boutique-banner.jpg", src: "FAUCONOIR 7.jpg", width: 2200 },
];

await mkdir(outDir, { recursive: true });

for (const { out, src, width } of assets) {
  const input = path.join(srcDir, src);
  const output = path.join(outDir, out);
  await sharp(input)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(output);
  const { size } = await import("node:fs/promises").then((fs) =>
    fs.stat(output),
  );
  console.log(`${out} ← ${src} (${Math.round(size / 1024)} Ko)`);
}