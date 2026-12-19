import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { ImageResponse } from "next/og";
import { photo } from "@/data/photos";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

/**
 * Shared Open Graph card: the photograph full-bleed, with the page title set
 * in condensed Archivo and the FORMA mark, matching the site's hero.
 */
export async function renderOgImage({ title, kicker, image }: { title: string; kicker: string; image: string }) {
  const p = photo(image);
  const cwd = process.cwd();
  const [display, text, source] = await Promise.all([
    readFile(join(cwd, "assets/fonts/Archivo-Condensed-SemiBold.ttf")),
    readFile(join(cwd, "assets/fonts/Archivo-Regular.ttf")),
    readFile(join(cwd, "public", p.src)),
  ]);
  const jpeg = await sharp(source).resize(ogSize.width, ogSize.height, { fit: "cover" }).jpeg({ quality: 80 }).toBuffer();
  const background = `data:image/jpeg;base64,${jpeg.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#1e1d1b" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={background}
          width={ogSize.width}
          height={ogSize.height}
          alt=""
          style={{ position: "absolute", top: 0, left: 0, width: ogSize.width, height: ogSize.height }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: ogSize.width,
            height: ogSize.height,
            display: "flex",
            backgroundImage:
              "linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.25) 55%, rgba(0,0,0,0.35) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: ogSize.width,
            height: ogSize.height,
            padding: "56px 64px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            color: "#eeeae2",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 30, height: 30, border: "3px solid #eeeae2", display: "flex", position: "relative" }}>
              <div style={{ position: "absolute", left: 6, top: 4, width: 3, height: 17, background: "#eeeae2" }} />
              <div style={{ position: "absolute", left: 6, top: 4, width: 13, height: 3, background: "#eeeae2" }} />
              <div style={{ position: "absolute", left: 6, top: 11, width: 9, height: 3, background: "#eeeae2" }} />
            </div>
            <div style={{ fontFamily: "Archivo Display", fontSize: 34, letterSpacing: -0.5 }}>FORMA</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontFamily: "Archivo Text", fontSize: 26, opacity: 0.85, marginBottom: 12 }}>{kicker}</div>
            <div style={{ fontFamily: "Archivo Display", fontSize: 108, lineHeight: 0.92, letterSpacing: -3, maxWidth: 980 }}>
              {title}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Archivo Display", data: display, weight: 600, style: "normal" },
        { name: "Archivo Text", data: text, weight: 400, style: "normal" },
      ],
    },
  );
}
