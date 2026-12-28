import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import { createOgImage, ogContentType, ogSize } from "@/lib/og";

export const alt = "Preview of the project";
export const size = ogSize;
export const contentType = ogContentType;

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return createOgImage({
    title: project.name,
    text: project.tagline,
    // The image maker cannot read .webp, so src/assets/og keeps a .jpg copy
    screenshot: slug,
  });
}
