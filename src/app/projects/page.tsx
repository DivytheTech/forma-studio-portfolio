import type { Metadata } from "next";
import { ProjectIndex } from "@/components/projects/ProjectIndex";
import { PageIntro } from "@/components/ui/PageIntro";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "Houses, apartment interiors, a public library, a gallery conversion and a retreat in a bamboo valley: the fictional project portfolio of FORMA Studio.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageIntro title="Projects">
        <p>
          Five buildings and interiors, from a 74&nbsp;m² apartment to a public library. Each began with a site visit and a
          question about what to keep.
        </p>
      </PageIntro>
      <section aria-label="Project index" className="frame pb-28 lg:pb-40">
        <ProjectIndex />
      </section>
    </>
  );
}
