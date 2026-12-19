import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "FORMA Studio: architecture for the long view";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    title: "Architecture for the long view",
    kicker: "Architecture and interiors. A concept project by DivytheTech",
    image: "hollow-field",
  });
}
