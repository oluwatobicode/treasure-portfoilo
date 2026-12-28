import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { getProject } from "@/data/projects";
import type { Review } from "@/data/reviews";

export function ReviewCard({ review }: { review: Review }) {
  const project = getProject(review.project);

  return (
    <figure className="rounded-[20px] border border-rule p-5 sm:p-7">
      {project && <p className="text-rust">{project.name}</p>}
      <blockquote className="mt-4 text-lg leading-[1.6] sm:mt-5 sm:text-xl">
        “{review.quote}”
      </blockquote>
      <div className="mt-4 flex flex-col gap-3 sm:mt-5 sm:flex-row sm:items-end sm:justify-between">
        <figcaption>
          <span className="block font-medium">{review.name}</span>
          <span className="text-ink-soft">
            {review.role}
            {project && `, ${project.name}`}
          </span>
        </figcaption>
        {project && (
          <p className="flex gap-5">
            <Link href={`/work/${project.slug}`} className="text-link">
              Case study
            </Link>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link inline-flex items-center gap-1"
              >
                Live site
                <Icon name="arrowUpRight" size={16} />
              </a>
            )}
          </p>
        )}
      </div>
    </figure>
  );
}
