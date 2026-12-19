"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { CATEGORIES, countByCategory, projects, type Category, type Project } from "@/data/projects";
import { photo } from "@/data/photos";
import { ProjectCaption } from "./ProjectCaption";

type Filter = "All" | Category;
const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Three alternating compositions keep the index from reading as a grid of
 * identical cards: wide-left, tall-right, and centred landscape.
 */
const layouts = [
  {
    image: "col-span-4 md:col-span-5 lg:col-span-7",
    caption: "col-span-4 md:col-span-3 lg:col-span-4 lg:col-start-9 md:self-end",
    ratio: "3/2",
    sizes: "(min-width: 1024px) 58vw, (min-width: 768px) 62vw, 100vw",
  },
  {
    image: "col-span-3 col-start-2 md:col-span-4 md:col-start-5 lg:col-span-5 lg:col-start-7 md:order-2",
    caption: "col-span-4 md:col-span-3 md:col-start-1 md:order-1 lg:col-span-4 lg:col-start-2 md:self-start md:pt-16",
    ratio: "4/5",
    sizes: "(min-width: 1024px) 42vw, (min-width: 768px) 50vw, 75vw",
  },
  {
    image: "col-span-4 md:col-span-6 md:col-start-2 lg:col-span-8 lg:col-start-3",
    caption: "col-span-4 md:col-span-5 md:col-start-2 lg:col-span-4 lg:col-start-3",
    ratio: "16/9",
    sizes: "(min-width: 1024px) 66vw, (min-width: 768px) 75vw, 100vw",
  },
];

/** All photos of a project in editorial order, without duplicates. */
function projectPhotoKeys(project: Project) {
  const keys = [project.cover, project.alternate];
  for (const block of project.sequence) {
    if (block.kind === "pair") keys.push(...block.images);
    else if (block.kind !== "note") keys.push(block.image);
  }
  return [...new Set(keys)];
}

/** Two photos whose orientation suits the frame, so nothing is cropped awkwardly. */
function picturesFor(project: Project, landscape: boolean) {
  const matching = projectPhotoKeys(project)
    .map(photo)
    .filter((p) => (p.width > p.height) === landscape);
  const fallback = [photo(project.cover), photo(project.alternate)];
  return [matching[0] ?? fallback[0], matching[1] ?? fallback[1]];
}

function IndexEntry({ project, index }: { project: Project; index: number }) {
  const layout = layouts[index % layouts.length];
  const [cover, alternate] = picturesFor(project, layout.ratio !== "4/5");

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.25 } }}
      transition={{ duration: 0.7, ease }}
      className="border-t border-rule pt-6 md:pt-8"
    >
      <Link href={`/projects/${project.slug}`} className="group grid-layout gap-y-6">
        <div className={layout.image}>
          <div className="relative overflow-hidden bg-stone" style={{ aspectRatio: layout.ratio }}>
            <Image
              src={cover.src}
              alt={cover.alt}
              fill
              sizes={layout.sizes}
              placeholder="blur"
              blurDataURL={cover.blurDataURL}
              preload={index === 0}
              className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-arch)] group-hover:scale-[1.03]"
            />
            {/* A second view fades in on hover, previewing the project's interior or detail. */}
            <Image
              src={alternate.src}
              alt=""
              fill
              sizes={layout.sizes}
              className="object-cover opacity-0 transition-opacity duration-700 ease-[var(--ease-arch)] [@media(hover:hover)]:group-hover:opacity-100"
            />
          </div>
        </div>
        <div className={layout.caption}>
          <ProjectCaption project={project} headingLevel="h2" />
          <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 border-t border-rule pt-3 type-meta">
            <dt className="text-graphite">Typology</dt>
            <dd>{project.typology}</dd>
            <dt className="text-graphite">Filed under</dt>
            <dd>{project.categories.join(", ")}</dd>
          </dl>
        </div>
      </Link>
    </motion.li>
  );
}

export function ProjectIndex() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter));
  const options: { value: Filter; count: number }[] = [
    { value: "All", count: projects.length },
    ...CATEGORIES.map((c) => ({ value: c as Filter, count: countByCategory(c) })),
  ];

  return (
    <div>
      <div
        role="group"
        aria-label="Filter projects by category"
        className="-mx-[clamp(1.25rem,4.2vw,4.5rem)] mb-14 flex gap-1 overflow-x-auto px-[clamp(1.25rem,4.2vw,4.5rem)] pb-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0 lg:mb-20"
      >
        <LayoutGroup id="project-filter">
          {options.map((option) => {
            const active = filter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(option.value)}
                className={`relative flex h-11 shrink-0 items-center gap-2 px-4 type-small transition-colors duration-300 ${
                  active ? "text-paper" : "text-ink hover:bg-stone"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="filter-active"
                    className="absolute inset-0 bg-ink"
                    transition={{ duration: 0.45, ease }}
                    aria-hidden="true"
                  />
                )}
                <span className="relative">{option.value}</span>
                <span className={`relative type-meta ${active ? "text-paper/60" : "text-graphite"}`}>
                  {option.count}
                </span>
              </button>
            );
          })}
        </LayoutGroup>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {filter === "All"
          ? `Showing all ${visible.length} projects`
          : `Showing ${visible.length} ${filter.toLowerCase()} project${visible.length === 1 ? "" : "s"}`}
      </p>

      <ul aria-label="Projects" className="space-y-20 md:space-y-28 lg:space-y-36">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project, i) => (
            <IndexEntry key={project.slug} project={project} index={i} />
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
