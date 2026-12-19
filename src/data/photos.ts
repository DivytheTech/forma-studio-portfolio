import sources from "./photo-sources.json";
import meta from "./photo-meta.json";

export type PhotoKey = (typeof sources.photos)[number]["key"];

export interface Photo {
  key: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  blurDataURL: string;
  author: string;
  authorUrl: string;
  sourceUrl: string;
}

type Meta = Record<string, { width: number; height: number; blurDataURL: string }>;
const metaByKey = meta as Meta;

const UTM = "utm_source=forma_studio_concept&utm_medium=referral";

const photoMap = new Map<string, Photo>(
  sources.photos.map((p) => {
    const m = metaByKey[p.key];
    if (!m) throw new Error(`Missing metadata for photo "${p.key}". Run npm run photos.`);
    return [
      p.key,
      {
        key: p.key,
        src: `/images/${p.key}.jpg`,
        width: m.width,
        height: m.height,
        blurDataURL: m.blurDataURL,
        alt: p.alt,
        author: p.author,
        authorUrl: `https://unsplash.com/@${p.username}?${UTM}`,
        sourceUrl: `https://unsplash.com/photos/${p.page}?${UTM}`,
      },
    ];
  }),
);

export function photo(key: string): Photo {
  const found = photoMap.get(key);
  if (!found) throw new Error(`Unknown photo key "${key}"`);
  return found;
}

export const allPhotos = [...photoMap.values()];

export const photoLicense = sources.license;
