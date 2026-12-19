import type { SequenceBlock } from "@/data/projects";
import { photo } from "@/data/photos";
import { Photo } from "@/components/ui/Photo";
import { ImageReveal, Reveal } from "@/components/motion/Reveal";

function Caption({ children, className = "" }: { children: string; className?: string }) {
  return <figcaption className={`mt-3 max-w-[52ch] type-small text-graphite ${className}`}>{children}</figcaption>;
}

/** Portrait photos get a taller frame so they are never cropped to slivers. */
function ratioFor(key: string, landscape: string, portrait: string) {
  const p = photo(key);
  return p.width >= p.height ? landscape : portrait;
}

export function ImageSequence({ blocks }: { blocks: SequenceBlock[] }) {
  return (
    <div className="space-y-20 md:space-y-28 lg:space-y-36">
      {blocks.map((block, i) => {
        switch (block.kind) {
          case "full":
            return (
              <figure key={i} className="frame">
                <ImageReveal>
                  <Photo
                    name={block.image}
                    ratio={ratioFor(block.image, "16/9", "4/5")}
                    sizes="(min-width: 1920px) 1780px, 92vw"
                    className="max-h-[92svh]"
                  />
                </ImageReveal>
                {block.caption && <Caption>{block.caption}</Caption>}
              </figure>
            );
          case "pair":
            return (
              <figure key={i} className="frame">
                <div className="grid-layout items-start gap-y-4">
                  <ImageReveal className="col-span-4 md:col-span-4 lg:col-span-6">
                    <Photo
                      name={block.images[0]}
                      ratio="4/5"
                      sizes="(min-width: 768px) 46vw, 92vw"
                    />
                  </ImageReveal>
                  <ImageReveal className="col-span-3 col-start-2 md:col-span-4 md:col-start-5 md:mt-24 lg:col-span-5 lg:col-start-8 lg:mt-40">
                    <Photo
                      name={block.images[1]}
                      ratio="4/5"
                      sizes="(min-width: 1024px) 38vw, (min-width: 768px) 46vw, 70vw"
                    />
                  </ImageReveal>
                </div>
                {block.caption && <Caption className="md:ml-[calc(50%+0.625rem)] lg:ml-[calc(58.33%+0.5rem)]">{block.caption}</Caption>}
              </figure>
            );
          case "offset": {
            const right = block.align === "right";
            return (
              <figure key={i} className="frame">
                <div className="grid-layout items-end gap-y-4">
                  <ImageReveal
                    className={`col-span-4 md:col-span-5 lg:col-span-6 ${
                      right ? "md:col-start-4 lg:col-start-6" : "md:col-start-1 lg:col-start-2"
                    }`}
                  >
                    <Photo
                      name={block.image}
                      ratio={ratioFor(block.image, "3/2", "4/5")}
                      sizes="(min-width: 1024px) 50vw, (min-width: 768px) 62vw, 92vw"
                    />
                  </ImageReveal>
                  <figcaption
                    className={`col-span-4 max-w-[34ch] type-small text-graphite md:col-span-3 ${
                      right
                        ? "md:col-start-1 md:row-start-1 lg:col-span-3 lg:col-start-2"
                        : "md:col-start-6 lg:col-span-3 lg:col-start-9"
                    }`}
                  >
                    {block.caption}
                  </figcaption>
                </div>
              </figure>
            );
          }
          case "note":
            return (
              <Reveal key={i} className="frame">
                <div className="grid-layout gap-y-4 border-t border-ink pt-6">
                  <h3 className="col-span-4 type-display-s md:col-span-3 lg:col-span-4 lg:col-start-2">
                    {block.heading}
                  </h3>
                  <p className="col-span-4 type-lead md:col-span-5 lg:col-span-6 lg:col-start-7">{block.body}</p>
                </div>
              </Reveal>
            );
        }
      })}
    </div>
  );
}
