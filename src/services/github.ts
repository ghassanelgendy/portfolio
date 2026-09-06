const GITHUB_USERNAME = "ghassanelgendy";
const CACHE_KEY = "gh-activity-cache-v1";
const CACHE_TTL_MS = 10 * 60 * 1000;

export interface GitHubActivityItem {
    id: string;
    repo: string;
    repoUrl: string;
    message: string;
    url: string;
    date: string;
}

interface GitHubPushEvent {
    id: string;
    type: string;
    repo: { name: string };
    created_at: string;
    payload: { head?: string };
}

interface GitHubCommitDetail {
    commit: { message: string; author: { date: string } | null };
    html_url: string;
}

function readCache(): GitHubActivityItem[] | null {
    try {
        const raw = sessionStorage.getItem(CACHE_KEY);
        if (!raw) return null;
        const { timestamp, items } = JSON.parse(raw) as { timestamp: number; items: GitHubActivityItem[] };
        if (Date.now() - timestamp > CACHE_TTL_MS) return null;
        return items;
    } catch {
        return null;
    }
}

function writeCache(items: GitHubActivityItem[]) {
    try {
        sessionStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), items }));
    } catch {
        // sessionStorage unavailable; skip caching
    }
}

// The public events API only exposes push refs (head/before SHAs), not commit
// messages, so each candidate push is resolved individually via the commits
// endpoint to get the real message.
export async function fetchRecentCommits(limit = 10): Promise<GitHubActivityItem[]> {
    const cached = readCache();
    if (cached) return cached;

    const eventsRes = await fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=30`
    );
    if (!eventsRes.ok) throw new Error(`GitHub API responded with ${eventsRes.status}`);

    const events = (await eventsRes.json()) as GitHubPushEvent[];
    const seenRepos = new Set<string>();
    const candidates: { repo: string; sha: string; fallbackDate: string }[] = [];

    for (const event of events) {
        if (event.type !== "PushEvent" || !event.payload.head) continue;
        // One commit per repo keeps the slideshow varied instead of one repo dominating.
        if (seenRepos.has(event.repo.name)) continue;
        seenRepos.add(event.repo.name);
        candidates.push({ repo: event.repo.name, sha: event.payload.head, fallbackDate: event.created_at });
        if (candidates.length >= limit) break;
    }

    const details = await Promise.all(
        candidates.map(async (candidate) => {
            try {
                const res = await fetch(`https://api.github.com/repos/${candidate.repo}/commits/${candidate.sha}`);
                if (!res.ok) return null;
                const detail = (await res.json()) as GitHubCommitDetail;
                const repoName = candidate.repo.split("/")[1] ?? candidate.repo;
                return {
                    id: candidate.sha,
                    repo: repoName,
                    repoUrl: `https://github.com/${candidate.repo}`,
                    message: detail.commit.message.split("\n")[0],
                    url: detail.html_url,
                    date: detail.commit.author?.date ?? candidate.fallbackDate,
                } satisfies GitHubActivityItem;
            } catch {
                return null;
            }
        })
    );

    const items = details.filter((item): item is GitHubActivityItem => item !== null);
    writeCache(items);
    return items;
}
