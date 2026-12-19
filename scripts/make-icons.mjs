/**
 * Renders the FORMA mark (src/app/icon.svg) into the raster icons browsers
 * still ask for: apple-icon.png (180px) and favicon.ico (16/32/48px PNG-in-ICO).
 * Run with: npm run icons
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const svg = await fs.readFile(path.join(root, "src/app/icon.svg"));

await sharp(svg, { density: 600 }).resize(180, 180).png().toFile(path.join(root, "src/app/apple-icon.png"));

const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => sharp(svg, { density: 600 }).resize(s, s).png().toBuffer()));

// ICO container: 6-byte header, 16-byte entry per image, then the PNG payloads.
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const entries = sizes.map((s, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(s, 0);
  e.writeUInt8(s, 1);
  e.writeUInt8(0, 2);
  e.writeUInt8(0, 3);
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(pngs[i].length, 8);
  e.writeUInt32LE(offset, 12);
  offset += pngs[i].length;
  return e;
});
await fs.writeFile(path.join(root, "src/app/favicon.ico"), Buffer.concat([header, ...entries, ...pngs]));
console.log("Wrote apple-icon.png and favicon.ico");
