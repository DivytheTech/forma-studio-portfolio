/**
 * Downloads every photograph listed in src/data/photo-sources.json from
 * Unsplash, resizes it for the web and writes:
 *   - public/images/<key>.jpg        (max 2400px on the long edge, mozjpeg q78)
 *   - src/data/photo-meta.json       (width, height and a tiny blur placeholder)
 *
 * The images are committed to the repository, so this script only needs to
 * run again when the photo list changes:  npm run photos
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sources = JSON.parse(
  await fs.readFile(path.join(root, "src/data/photo-sources.json"), "utf8"),
);
const outDir = path.join(root, "public/images");
await fs.mkdir(outDir, { recursive: true });

const force = process.argv.includes("--force");
const meta = {};

for (const photo of sources.photos) {
  const file = path.join(outDir, `${photo.key}.jpg`);
  let exists = false;
  try {
    await fs.access(file);
    exists = true;
  } catch {}

  if (!exists || force) {
    const url = `https://images.unsplash.com/photo-${photo.image}?w=2400&q=90&fm=jpg`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Download failed for ${photo.key}: ${res.status}`);
    const input = Buffer.from(await res.arrayBuffer());
    await sharp(input)
      .rotate()
      .resize(2400, 2400, { fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 78, mozjpeg: true, progressive: true })
      .toFile(file);
    console.log("saved", photo.key);
  }

  const image = sharp(file);
  const { width, height } = await image.metadata();
  const blur = await image
    .clone()
    .resize(16, 16, { fit: "inside" })
    .jpeg({ quality: 50 })
    .toBuffer();
  meta[photo.key] = {
    width,
    height,
    blurDataURL: `data:image/jpeg;base64,${blur.toString("base64")}`,
  };
}

await fs.writeFile(
  path.join(root, "src/data/photo-meta.json"),
  JSON.stringify(meta, null, 2) + "\n",
);
console.log(`Wrote metadata for ${Object.keys(meta).length} photos.`);
