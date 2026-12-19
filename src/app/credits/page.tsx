import type { Metadata } from "next";
import Image from "next/image";
import { PageIntro } from "@/components/ui/PageIntro";
import { projects } from "@/data/projects";
import { photo, photoLicense } from "@/data/photos";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Photo credits",
  description: "Photographers and licences for the images used on the FORMA Studio concept website.",
  path: "/credits",
});

function projectImages(slug: string) {
  const project = projects.find((p) => p.slug === slug)!;
  const keys = new Set<string>([project.cover, project.alternate]);
  for (const block of project.sequence) {
    if (block.kind === "full" || block.kind === "offset") keys.add(block.image);
    if (block.kind === "pair") block.images.forEach((k) => keys.add(k));
  }
  return [...keys].map(photo);
}

const groups = [
  ...projects.map((p) => ({ id: p.slug, title: p.name, photos: projectImages(p.slug) })),
  {
    id: "studio-pages",
    title: "Studio pages",
    photos: ["bamboo-facade", "kade-open-plan", "terrace-walkway", "studio-light", "studio-corridor", "studio-vault"].map(
      photo,
    ),
  },
];

export default function CreditsPage() {
  return (
    <>
      <PageIntro title="Photo credits">
        <p>
          All architectural photography on this site is illustrative. FORMA Studio and its projects are fictional; the
          photographs show real buildings and interiors by other architects and designers, used as stand-ins. They are
          not work by FORMA or {site.builtBy}, and no authorship of the buildings is claimed. The photographs are by
          the photographers below, used under the{" "}
          <a href={photoLicense.url} className="link-rule" target="_blank" rel="noopener noreferrer">
            {photoLicense.name}
          </a>
          .
        </p>
      </PageIntro>

      <div className="frame pb-24 lg:pb-36">
        <p className="mb-16 max-w-[70ch] border-l-2 border-ink pl-4 type-small text-graphite">
          {photoLicense.summary} Images were resized for the web; the originals are linked below.
        </p>

        {groups.map((group) => (
          <section key={group.id} aria-labelledby={`credits-${group.id}`} className="mb-16 lg:mb-24">
            <h2
              id={`credits-${group.id}`}
              className="mb-6 border-t border-ink pt-4 type-display-s"
            >
              {group.title}
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 lg:grid-cols-6">
              {group.photos.map((p) => (
                <li key={p.key}>
                  <div className="relative aspect-[4/3] overflow-hidden bg-stone">
                    <Image
                      src={p.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 15vw, (min-width: 768px) 23vw, 46vw"
                      placeholder="blur"
                      blurDataURL={p.blurDataURL}
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-2 type-meta">
                    <a href={p.authorUrl} className="link-rule" target="_blank" rel="noopener noreferrer">
                      {p.author}
                    </a>
                  </p>
                  <p className="type-meta text-graphite">
                    <a href={p.sourceUrl} className="link-draw" target="_blank" rel="noopener noreferrer">
                      View on Unsplash<span className="sr-only"> (photo of {p.alt.toLowerCase()})</span>
                    </a>
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section aria-labelledby="credits-type" className="border-t border-ink pt-4">
          <h2 id="credits-type" className="mb-3 type-display-s">
            Type and icons
          </h2>
          <p className="max-w-[60ch] type-small text-graphite">
            Set in Archivo by Omnibus-Type, under the SIL Open Font License 1.1. Interface icons from Lucide (ISC
            License; portions derived from Feather, MIT License). Full licence texts are included with the source code
            in THIRD_PARTY_NOTICES.md.
          </p>
        </section>
      </div>
    </>
  );
}
