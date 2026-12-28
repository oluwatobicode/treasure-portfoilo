import { cacheLife } from "next/cache";

export interface ContributionDay {
  date: string;
  // 0 is no activity, 4 is the busiest
  level: number;
}

export interface Contributions {
  total: number;
  days: ContributionDay[];
}

// Reads the public contribution graph, so no GitHub token is needed
export async function getContributions(username: string): Promise<Contributions | null> {
  "use cache";
  try {
    const res = await fetch(`https://github.com/users/${username}/contributions`, {
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
    const html = await res.text();

    const days = [...html.matchAll(/<td[^>]*data-date="([^"]+)"[^>]*data-level="(\d)"/g)]
      .map(([, date, level]) => ({ date, level: Number(level) }))
      .sort((a, b) => a.date.localeCompare(b.date));
    if (days.length === 0) throw new Error("No days found in the GitHub page");

    const total = html.match(/([\d,]+)\s+contributions?\s+in the last year/)?.[1] ?? "0";
    cacheLife("days");
    return { total: Number(total.replace(/,/g, "")), days };
  } catch {
    // Try again soon instead of keeping an empty graph all day
    cacheLife("minutes");
    return null;
  }
}
