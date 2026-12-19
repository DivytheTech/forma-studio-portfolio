import type { Project } from "@/data/projects";

/** Name, place and year for a project, used in teasers and the index. */
export function ProjectCaption({
  project,
  showSummary = true,
  headingLevel = "h3",
}: {
  project: Project;
  showSummary?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <div>
      <Heading className="type-display-s">
        <span className="link-draw [background-size:0%_2px] group-hover:[background-size:100%_2px]">
          {project.name}
        </span>
      </Heading>
      <p className="mt-2 type-small text-graphite">
        {project.location}, {project.country}
        <span className="mx-2 inline-block h-[0.55em] w-px translate-y-[0.05em] bg-concrete" aria-hidden="true" />
        {project.year}
      </p>
      {showSummary && <p className="mt-4 max-w-[40ch] type-body text-ink/85">{project.summary}</p>}
    </div>
  );
}
