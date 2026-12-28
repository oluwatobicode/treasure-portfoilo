import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { ToolList } from "@/components/ui/ToolList";
import { ProjectSection } from "@/components/work/ProjectSection";
import { getNextProject, getProject, projects } from "@/data/projects";
import { site, SITE_URL } from "@/data/site";
import { pageMeta } from "@/lib/seo";

// Every project is built ahead of time, so no loading state is needed
export const instant = false;

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMeta({
    path: `/work/${slug}`,
    title: project.name,
    description: `${project.tagline} ${project.solution}`,
  });
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = getNextProject(slug);

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.name,
          description: project.tagline,
          url: `${SITE_URL}/work/${slug}`,
          image: `${SITE_URL}${project.image}`,
          author: { "@type": "Person", name: site.name, url: SITE_URL },
        }}
      />
      <Reveal>
        <Link
          href="/work"
          className="inline-flex items-center gap-2 transition-colors hover:text-rust"
        >
          <Icon name="arrowLeft" size={18} />
          All work
        </Link>

        <h1 className="mt-9 text-[2.125rem] leading-[1.15] font-medium tracking-tight sm:mt-11 sm:text-[2.875rem]">
          {project.name}
        </h1>
        <p className="mt-3 text-lg text-ink-soft sm:text-[1.4375rem]">{project.tagline}</p>
        <p className="mt-3 text-ink-soft">
          {project.role}.{" "}
          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link inline-flex items-center gap-1.5"
            >
              {new URL(project.link).hostname.replace("www.", "")}
              <Icon name="arrowUpRight" size={16} />
            </a>
          ) : (
            "In development."
          )}
        </p>
        {project.code && (
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
            {project.code.map((repo) => (
              <li key={repo.href}>
                <a
                  href={repo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link inline-flex items-center gap-2"
                >
                  <Icon name="github" size={17} />
                  {repo.name}
                </a>
              </li>
            ))}
          </ul>
        )}
      </Reveal>

      <Reveal delay={90}>
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={1600}
          height={1000}
          sizes="(min-width: 788px) 740px, 100vw"
          priority
          className="mt-9 aspect-16/10 w-full rounded-xl border border-rule object-cover object-top sm:mt-11 sm:rounded-[18px]"
        />
      </Reveal>

      <ProjectSection title="The problem">
        <p>{project.problem}</p>
      </ProjectSection>
      <ProjectSection title="The solution">
        <p>{project.solution}</p>
      </ProjectSection>
      <ProjectSection title="How it works">
        {project.howItWorks.map((point) => (
          <p key={point}>{point}</p>
        ))}
      </ProjectSection>
      <Reveal>
        <section className="mt-9 sm:mt-11">
          <h2 className="mb-4.5 text-rust">Built with</h2>
          <ToolList tools={project.tools} />
        </section>
      </Reveal>

      <Reveal>
        <Link href={`/work/${next.slug}`} className="group mt-9 block sm:mt-11">
          <span className="text-rust">Next project</span>
          <span className="mt-4 flex items-center justify-between gap-6">
            <span>
              <span className="block text-lg font-medium transition-colors group-hover:text-rust">
                {next.name}
              </span>
              <span className="text-ink-soft">{next.tagline}</span>
            </span>
            <Icon name="arrowUpRight" size={18} className="shrink-0" />
          </span>
        </Link>
      </Reveal>
    </article>
  );
}
