import { getProject, projects } from "@/data/projects";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "FORMA Studio project";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug) ?? projects[0];
  return renderOgImage({
    title: project.name,
    kicker: `${project.typology}, ${project.location}, ${project.year}`,
    image: project.cover,
  });
}
