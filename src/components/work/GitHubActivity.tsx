import { site } from "@/data/site";
import { getContributions } from "@/lib/github";

const LEVELS = ["bg-rule", "bg-rust/30", "bg-rust/50", "bg-rust/75", "bg-rust"];

export async function GitHubActivity() {
  const activity = await getContributions(site.githubUsername);
  if (!activity) return null;

  // Line the first day up with its weekday, Sunday first
  const offset = new Date(`${activity.days[0].date}T00:00:00Z`).getUTCDay();
  const label = `${activity.total.toLocaleString("en")} contributions in the last year`;

  return (
    <section aria-label="GitHub activity" className="mt-14">
      {/* Phones show the latest months, wider screens the whole year */}
      <div className="flex justify-end overflow-hidden">
        <div
          role="img"
          aria-label={label}
          className="grid shrink-0 auto-cols-[11px] grid-flow-col grid-rows-[repeat(7,11px)] gap-1 sm:w-full sm:auto-cols-fr sm:gap-[3px]"
        >
          {activity.days.map((day, i) => (
            <span
              key={day.date}
              className={`rounded-[3px] ${LEVELS[day.level]}`}
              style={i === 0 ? { gridRowStart: offset + 1 } : undefined}
            />
          ))}
        </div>
      </div>
      <p className="mt-4 text-ink-soft">
        {label}. See the code at{" "}
        <a
          href={`https://github.com/${site.githubUsername}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link"
        >
          github.com/{site.githubUsername}
        </a>
        .
      </p>
    </section>
  );
}
