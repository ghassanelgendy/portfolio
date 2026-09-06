const GITHUB_USERNAME = "ghassanelgendy";
const CACHE_KEY = "gh-activity-cache-v1";
const CACHE_TTL_MS = 10 * 60 * 1000;
const MAX_REPOS = 6;

export interface GitHubActivityItem {
    id: string;
    repo: string;
    repoUrl: string;
    message: string;
    url: string;
    date: string;
}

interface GitHubPushEvent {
    type: string;
    repo: { name: string };
}

interface GitHubCommitDetail {
    sha: string;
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

// The public events API only exposes push refs, not commit messages, and
// resolving each one individually via the commit-detail endpoint burns
// through the unauthenticated 60 req/hour limit almost immediately (one
// call per commit shown). Instead: use events just to discover which repos
// were recently pushed to (one call), then pull each repo's commit list in
// a single call per repo -- far fewer requests for the same or more data.
export async function fetchRecentCommits(limit = 30): Promise<GitHubActivityItem[]> {
    const cached = readCache();
    if (cached) return cached;

    const eventsRes = await fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=30`
    );
    if (!eventsRes.ok) throw new Error(`GitHub API responded with ${eventsRes.status}`);

    const events = (await eventsRes.json()) as GitHubPushEvent[];
    const repos: string[] = [];
    for (const event of events) {
        if (event.type !== "PushEvent") continue;
        if (repos.includes(event.repo.name)) continue;
        repos.push(event.repo.name);
        if (repos.length >= MAX_REPOS) break;
    }

    const perRepoCommits = await Promise.all(
        repos.map(async (repo) => {
            try {
                const res = await fetch(
                    `https://api.github.com/repos/${repo}/commits?author=${GITHUB_USERNAME}&per_page=10`
                );
                if (!res.ok) return [];
                const commits = (await res.json()) as GitHubCommitDetail[];
                const repoName = repo.split("/")[1] ?? repo;
                return commits.map(
                    (c): GitHubActivityItem => ({
                        id: c.sha,
                        repo: repoName,
                        repoUrl: `https://github.com/${repo}`,
                        message: c.commit.message.split("\n")[0],
                        url: c.html_url,
                        date: c.commit.author?.date ?? new Date(0).toISOString(),
                    })
                );
            } catch {
                return [];
            }
        })
    );

    const items = perRepoCommits
        .flat()
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, limit);

    writeCache(items);
    return items;
}
