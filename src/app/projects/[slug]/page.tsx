import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getNextProject, getProject, projects } from "@/data/projects";
import { photo } from "@/data/photos";
import { SpecSheet } from "@/components/project/SpecSheet";
import { ImageSequence } from "@/components/project/ImageSequence";
import { Reveal } from "@/components/motion/Reveal";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.name,
    description: `${project.summary} ${project.typology} in ${project.location}, ${project.country}, ${project.year}. A fictional FORMA Studio project.`,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      siteName: "FORMA Studio",
      url: `/projects/${project.slug}`,
      title: `${project.name} | FORMA Studio`,
      description: project.summary,
      images: [{ url: `/projects/${project.slug}/opengraph-image`, width: 1200, height: 630, alt: project.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} | FORMA Studio`,
      description: project.summary,
      images: [`/projects/${project.slug}/opengraph-image`],
    },
  };
}

/**
 * The shell (and this fallback) is shared by every project link, so client
 * navigations are instant; the project itself streams in from the prerender.
 */
function ProjectSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="h-[78svh] min-h-[520px] bg-ink md:h-[100svh] md:min-h-[680px]" />
    </div>
  );
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<ProjectSkeleton />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const cover = photo(project.cover);
  const next = getNextProject(project.slug);
  const nextCover = photo(next.cover);
  const photographers = [...new Set(project.sequence.flatMap((b) =>
    b.kind === "full" || b.kind === "offset" ? [b.image] : b.kind === "pair" ? b.images : [],
  ).concat(project.cover).map((k) => photo(k).author))];

  return (
    <article>
      {/* Hero */}
      <header className="relative h-[78svh] min-h-[520px] overflow-hidden bg-ink text-paper md:h-[100svh] md:min-h-[680px]">
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          placeholder="blur"
          blurDataURL={cover.blurDataURL}
          className="object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/10" />
        <div className="on-dark frame absolute inset-x-0 bottom-0 pb-10 lg:pb-14">
          <nav aria-label="Breadcrumb" className="mb-5 type-small text-paper/75">
            <ol className="flex gap-2">
              <li>
                <Link href="/projects" className="link-draw">
                  Projects
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{project.name}</li>
            </ol>
          </nav>
          <div className="grid-layout items-end gap-y-6">
            <h1 className="col-span-4 type-display-xl md:col-span-8 lg:col-span-9">{project.name}</h1>
            <p className="col-span-4 type-small text-paper/85 md:col-span-4 lg:col-span-3 lg:pb-3">
              {project.typology}
              <br />
              {project.location}, {project.country}, {project.year}
              <span className="mt-2 block text-paper/60">Illustrative photography</span>
            </p>
          </div>
        </div>
      </header>

      {/* Overview and specifications */}
      <section aria-label="Overview" className="frame section-space">
        <div className="grid-layout gap-y-14">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <p className="type-lead">{project.overview[0]}</p>
            {project.overview.slice(1).map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="mt-6 max-w-[62ch] type-body text-ink/85">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="col-span-4 md:col-span-5 lg:col-span-4 lg:col-start-9">
            <SpecSheet project={project} />
          </div>
        </div>
      </section>

      {/* Concept */}
      <section aria-labelledby={`concept-${project.slug}`} className="on-dark bg-ink text-paper">
        <div className="frame section-space grid-layout gap-y-10">
          <h2 id={`concept-${project.slug}`} className="col-span-4 type-small text-paper/60 md:col-span-2 lg:col-span-3">
            Concept
          </h2>
          <div className="col-span-4 md:col-span-6 lg:col-span-8">
            <Reveal>
              <p className="type-display-m">{project.concept.statement}</p>
            </Reveal>
            <div className="mt-12 grid gap-6 type-body text-paper/80 md:grid-cols-2 md:gap-10">
              {project.concept.body.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-14 border-t border-paper/20 pt-5">
              <h3 className="mb-3 type-meta text-paper/60">Materials</h3>
              <ul className="flex flex-wrap gap-x-8 gap-y-2 type-small">
                {project.materials.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Images */}
      <section aria-label="Photographs" className="section-space">
        <ImageSequence blocks={project.sequence} />
        <p className="frame mt-16 type-meta text-graphite lg:mt-24">
          Illustrative photography: real buildings by other architects, standing in for this fictional project. They
          are not FORMA designs. Photographs by {photographers.join(", ")} on Unsplash.{" "}
          <Link href="/credits" className="link-rule">
            Image credits
          </Link>
        </p>
      </section>

      {/* Next project */}
      <nav aria-label="Next project" className="border-t border-rule">
        <Link href={`/projects/${next.slug}`} className="group frame grid-layout gap-y-6 py-16 lg:py-24">
          <div className="col-span-4 md:col-span-4 lg:col-span-6">
            <p className="type-small text-graphite">Next project</p>
            <p className="mt-4 type-display-l">
              <span className="link-draw [background-size:0%_3px] group-hover:[background-size:100%_3px]">
                {next.name}
              </span>
            </p>
            <p className="mt-4 type-small text-graphite">
              {next.location}, {next.country}, {next.year}
            </p>
          </div>
          <div className="col-span-4 md:col-span-4 lg:col-span-5 lg:col-start-8">
            <div className="relative aspect-[3/2] overflow-hidden bg-stone">
              <Image
                src={nextCover.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 92vw"
                placeholder="blur"
                blurDataURL={nextCover.blurDataURL}
                className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-arch)] group-hover:scale-[1.04]"
              />
            </div>
          </div>
        </Link>
      </nav>
    </article>
  );
}
