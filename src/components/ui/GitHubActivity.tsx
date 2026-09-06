import { useEffect, useState } from "react";
import { fetchRecentCommits, type GitHubActivityItem } from "../../services/github";

const GITHUB_PROFILE_URL = "https://github.com/ghassanelgendy";

function TickerEntry({ item }: { item: GitHubActivityItem }) {
    return (
        <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 px-6 text-sm text-slate-300 transition-colors hover:text-white"
        >
            <span className="font-semibold text-sky-400">{item.repo}</span>
            <span className="text-slate-600">&middot;</span>
            <span>{item.message}</span>
        </a>
    );
}

export default function GitHubActivity() {
    const [items, setItems] = useState<GitHubActivityItem[]>([]);
    const [status, setStatus] = useState<"loading" | "ready" | "empty" | "error">("loading");

    useEffect(() => {
        fetchRecentCommits()
            .then((data) => {
                setItems(data);
                setStatus(data.length > 0 ? "ready" : "empty");
            })
            .catch(() => setStatus("error"));
    }, []);

    if (status === "loading" || status === "empty" || status === "error") return null;

    // Slower scroll for longer lists so reading pace stays roughly constant.
    const duration = Math.max(24, items.length * 3.5);

    return (
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 py-3">
            <div className="flex items-center">
                <a
                    href={GITHUB_PROFILE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex shrink-0 items-center gap-2 border-r border-white/10 px-6 text-xs font-semibold uppercase tracking-[0.15em] text-slate-400 transition-colors hover:text-white"
                >
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    Recent commits
                </a>

                <div className="relative flex-1 overflow-hidden">
                    <div
                        className="gh-ticker-track flex w-max items-center"
                        style={{ "--gh-duration": `${duration}s` } as React.CSSProperties}
                    >
                        {items.map((item) => (
                            <TickerEntry key={`a-${item.id}`} item={item} />
                        ))}
                        {items.map((item) => (
                            <TickerEntry key={`b-${item.id}`} item={item} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
