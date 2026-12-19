import type { Project } from "@/data/projects";

/**
 * Project specifications set like the title block of a construction drawing:
 * a ruled frame with the project name on top and label/value rows beneath.
 */
export function SpecSheet({ project }: { project: Project }) {
  return (
    <section aria-labelledby={`specs-${project.slug}`} className="border border-ink">
      <div className="flex items-baseline justify-between gap-4 border-b border-ink px-4 py-3">
        <h2 id={`specs-${project.slug}`} className="type-small font-[560]">
          Project information
        </h2>
        <span className="type-meta text-graphite">{project.year}</span>
      </div>
      <dl>
        {project.specs.map((spec) => (
          <div
            key={spec.label}
            className="grid grid-cols-[minmax(7.5rem,40%)_1fr] gap-4 border-b border-rule px-4 py-2.5 last:border-b-0"
          >
            <dt className="type-meta text-graphite">{spec.label}</dt>
            <dd className="type-small">{spec.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
