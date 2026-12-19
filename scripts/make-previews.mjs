// Creates lightweight JPEG previews of the portfolio screenshots for the README.
// The full-resolution PNGs stay in portfolio-assets/; previews go to portfolio-assets/previews/.
//   npm run previews
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = path.join(process.cwd(), "portfolio-assets");
const OUT = path.join(SRC, "previews");
await mkdir(OUT, { recursive: true });

const files = (await readdir(SRC)).filter((f) => f.endsWith(".png") && !f.includes("-full"));

for (const file of files) {
  const isMobile = file.includes("mobile");
  const target = path.join(OUT, file.replace(/\.png$/, ".jpg"));
  await sharp(path.join(SRC, file))
    .resize({ width: isMobile ? 780 : 1600, withoutEnlargement: true })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(target);
  console.log(`preview ${path.basename(target)}`);
}
