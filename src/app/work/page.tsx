import type { Metadata } from "next";
import { PageTitle } from "@/components/ui/PageTitle";
import { Reveal } from "@/components/ui/Reveal";
import { GitHubActivity } from "@/components/work/GitHubActivity";
import { ProjectCard } from "@/components/work/ProjectCard";
import { projects } from "@/data/projects";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/work",
  title: "Work",
  description:
    "Web platforms, developer tools and a mobile app that I designed, built and shipped.",
});

export default function WorkPage() {
  return (
    <>
      <Reveal>
        <PageTitle>Work</PageTitle>
      </Reveal>
      <div className="spotlight mt-3 grid gap-x-6 gap-y-9 sm:grid-cols-2 sm:gap-y-11">
        {projects.map((project, i) => (
          <Reveal key={project.slug} delay={(i % 2) * 90}>
            <ProjectCard project={project} priority={i < 2} />
          </Reveal>
        ))}
      </div>
      <Reveal>
        <GitHubActivity />
      </Reveal>
    </>
  );
}
