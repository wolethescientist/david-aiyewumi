import { SITE_CONFIG } from "@/data/site";

export interface GitHubActivity {
  /** ISO time of the most recent public push. */
  lastPushAt: string | null;
  /** Push events per week, oldest first, for the last 12 weeks. */
  weeks: number[];
}

const WEEKS = 12;
const USERNAME = SITE_CONFIG.github.split("/").pop() ?? "";

interface GitHubEvent {
  type: string;
  created_at: string;
}

/**
 * Public push activity, refreshed at most once an hour.
 * Only timestamps are used; repo names are never read or shown, because
 * public events can include work for clients whose projects are private.
 */
export async function getGitHubActivity(): Promise<GitHubActivity | null> {
  if (!USERNAME) return null;
  try {
    const events: GitHubEvent[] = [];
    for (let page = 1; page <= 3; page++) {
      const res = await fetch(
        `https://api.github.com/users/${USERNAME}/events/public?per_page=100&page=${page}`,
        {
          headers: { Accept: "application/vnd.github+json", "User-Agent": "portfolio-site" },
          next: { revalidate: 3600 },
        },
      );
      if (!res.ok) break;
      const batch = (await res.json()) as GitHubEvent[];
      events.push(...batch);
      if (batch.length < 100) break;
    }

    const pushes = events
      .filter((e) => e.type === "PushEvent")
      .map((e) => new Date(e.created_at).getTime());
    if (pushes.length === 0) return null;

    const now = Date.now();
    const week = 7 * 24 * 60 * 60 * 1000;
    const weeks = Array.from({ length: WEEKS }, () => 0);
    for (const t of pushes) {
      const ago = Math.floor((now - t) / week);
      if (ago >= 0 && ago < WEEKS) weeks[WEEKS - 1 - ago] = (weeks[WEEKS - 1 - ago] ?? 0) + 1;
    }

    return { lastPushAt: new Date(Math.max(...pushes)).toISOString(), weeks };
  } catch {
    return null;
  }
}
