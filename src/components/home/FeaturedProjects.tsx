import Link from "next/link";
import { getProject, projects } from "@/data/projects";
import { Photo } from "@/components/ui/Photo";
import { ImageReveal, Reveal } from "@/components/motion/Reveal";
import { ProjectCaption } from "@/components/projects/ProjectCaption";

const zoom = "transition-transform duration-[1.2s] ease-[var(--ease-arch)] group-hover:scale-[1.035]";

export function FeaturedProjects() {
  const bamboo = getProject("bamboo-court-house")!;
  const kade = getProject("kade-apartment")!;
  const terrace = getProject("terrace-library")!;

  return (
    <section aria-labelledby="featured-title" className="section-space pt-0 md:pt-0">
      <div className="frame">
        <div className="mb-12 flex items-end justify-between gap-6 border-t border-rule pt-5 lg:mb-20">
          <h2 id="featured-title" className="type-display-m">
            Selected work
          </h2>
          <Link href="/projects" className="shrink-0 pb-1 type-small link-rule">
            All {projects.length} projects
          </Link>
        </div>

        {/* Composition A: wide landscape, caption set low on the right */}
        <Link href={`/projects/${bamboo.slug}`} className="group grid-layout items-end gap-y-6">
          <ImageReveal className="col-span-4 -mx-[clamp(1.25rem,4.2vw,4.5rem)] md:col-span-8 md:mx-0 lg:col-span-8">
            <Photo
              name="bamboo-facade"
              ratio="3/2"
              sizes="(min-width: 1024px) 66vw, 100vw"
              imgClassName={zoom}
            />
          </ImageReveal>
          <Reveal className="col-span-4 md:col-span-5 lg:col-span-3 lg:col-start-10">
            <ProjectCaption project={bamboo} />
          </Reveal>
        </Link>

        {/* Composition B: caption leads at the top left, tall image set right of centre */}
        <Link
          href={`/projects/${kade.slug}`}
          className="group mt-24 grid-layout gap-y-6 md:mt-32 lg:mt-44"
        >
          <Reveal className="order-2 col-span-4 md:order-1 md:col-span-3 lg:col-span-4 lg:pt-24">
            <ProjectCaption project={kade} />
          </Reveal>
          <ImageReveal className="order-1 col-span-3 col-start-2 md:order-2 md:col-span-5 md:col-start-4 lg:col-span-5 lg:col-start-6">
            <Photo
              name="kade-open-plan"
              ratio="4/5"
              sizes="(min-width: 1024px) 40vw, (min-width: 768px) 60vw, 75vw"
              imgClassName={zoom}
            />
          </ImageReveal>
        </Link>

        {/* Composition C: a staggered pair of portrait views */}
        <Link
          href={`/projects/${terrace.slug}`}
          className="group mt-24 grid-layout gap-y-6 md:mt-32 lg:mt-44"
        >
          <ImageReveal className="col-span-2 md:col-span-3 lg:col-span-4 lg:col-start-2">
            <Photo
              name="terrace-walkway"
              ratio="3/4"
              sizes="(min-width: 1024px) 33vw, 50vw"
              imgClassName={zoom}
            />
          </ImageReveal>
          <div className="col-span-2 mt-16 md:col-span-5 md:mt-28 lg:col-span-5 lg:col-start-7 lg:mt-40">
            <ImageReveal>
              <Photo
                name="terrace-atrium"
                ratio="4/5"
                sizes="(min-width: 1024px) 40vw, 50vw"
                imgClassName={zoom}
              />
            </ImageReveal>
          </div>
          <Reveal className="col-span-4 md:col-span-5 md:col-start-4 lg:col-span-4 lg:col-start-7">
            <ProjectCaption project={terrace} />
          </Reveal>
        </Link>
      </div>
    </section>
  );
}
