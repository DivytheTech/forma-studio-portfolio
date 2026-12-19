import Image from "next/image";
import { photo } from "@/data/photos";

interface PhotoProps {
  name: string;
  /** CSS aspect ratio for the frame, e.g. "4/5". Defaults to the photo's own ratio. */
  ratio?: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
  preload?: boolean;
  /** Focal point for object-position, e.g. "50% 30%" */
  focus?: string;
  alt?: string;
}

/**
 * Framed photograph. The frame owns the aspect ratio so crops stay
 * consistent across breakpoints; the image fills it with object-cover.
 */
export function Photo({
  name,
  ratio,
  sizes,
  className = "",
  imgClassName = "",
  preload = false,
  focus,
  alt,
}: PhotoProps) {
  const p = photo(name);
  return (
    <div
      className={`relative overflow-hidden bg-stone ${className}`}
      style={{ aspectRatio: ratio ?? `${p.width}/${p.height}` }}
    >
      <Image
        src={p.src}
        alt={alt ?? p.alt}
        fill
        sizes={sizes}
        placeholder="blur"
        blurDataURL={p.blurDataURL}
        preload={preload}
        fetchPriority={preload ? "high" : undefined}
        className={`object-cover ${imgClassName}`}
        style={focus ? { objectPosition: focus } : undefined}
      />
    </div>
  );
}
