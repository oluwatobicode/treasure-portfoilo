import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import type { Project } from "@/data/projects";

interface Props {
  project: Project;
  priority?: boolean;
}

export function ProjectCard({ project, priority = false }: Props) {
  return (
    <article className="group relative">
      <div className="relative overflow-hidden rounded-2xl border border-rule bg-surface">
        <Image
          src={project.image}
          alt=""
          width={1600}
          height={1000}
          sizes="(min-width: 640px) 358px, 100vw"
          priority={priority}
          className="aspect-16/10 w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        {project.client && (
          <span className="absolute top-3 left-3 rounded-full border border-rule bg-page/90 px-2.5 py-1 text-[0.8125rem] leading-none font-medium backdrop-blur-sm">
            Client project
          </span>
        )}
      </div>
      <div className="mt-4 flex h-6 items-center justify-between gap-3">
        <h2 className="text-lg font-medium transition-colors group-hover:text-rust">
          {/* The link covers the whole card */}
          <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0">
            {project.name}
          </Link>
        </h2>
        <div className="flex items-center gap-4">
          {!project.link && <span className="text-ink-faint">In development</span>}
          {project.code && (
            <a
              href={project.code[0].href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`See the ${project.name} code on GitHub`}
              className="relative z-10 -my-3 -mx-2 px-2 py-3 transition-colors hover:text-rust"
            >
              <Icon name="github" size={19} />
            </a>
          )}
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit the ${project.name} website`}
              className="relative z-10 -my-3 -mx-2 px-2 py-3 transition-colors hover:text-rust"
            >
              <Icon name="globe" size={20} />
            </a>
          )}
        </div>
      </div>
      <p className="mt-1.5 leading-[1.35] text-ink-soft">{project.tagline}</p>
    </article>
  );
}
