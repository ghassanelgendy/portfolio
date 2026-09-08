import { useEffect, useState, type CSSProperties } from "react";
import { fetchActivityFeed, type ActivityItem, type ActivityKind } from "../../services/activity";

const ICON_PATHS: Record<ActivityKind, string> = {
    commit:
        "M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z",
    project: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4",
    blog: "M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z",
    cert: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
};

const KIND_STYLES: Record<
    ActivityKind,
    { text: string; bg: string; border: string; glow: string; stroke: boolean; defaultBadge: string }
> = {
    commit: {
        text: "text-sky-400",
        bg: "bg-sky-500/10",
        border: "border-sky-500/25",
        glow: "hover:border-sky-500/50 hover:bg-sky-500/15",
        stroke: false,
        defaultBadge: "Git",
    },
    project: {
        text: "text-blue-400",
        bg: "bg-blue-500/10",
        border: "border-blue-500/25",
        glow: "hover:border-blue-500/50 hover:bg-blue-500/15",
        stroke: true,
        defaultBadge: "Project",
    },
    blog: {
        text: "text-purple-400",
        bg: "bg-purple-500/10",
        border: "border-purple-500/25",
        glow: "hover:border-purple-500/50 hover:bg-purple-500/15",
        stroke: true,
        defaultBadge: "Article",
    },
    cert: {
        text: "text-emerald-400",
        bg: "bg-emerald-500/10",
        border: "border-emerald-500/25",
        glow: "hover:border-emerald-500/50 hover:bg-emerald-500/15",
        stroke: true,
        defaultBadge: "Cert",
    },
};

function formatTimeAgo(dateStr: string): string {
    try {
        const time = new Date(dateStr).getTime();
        if (isNaN(time)) return "";
        const diffSecs = Math.max(0, Math.floor((Date.now() - time) / 1000));
        if (diffSecs < 60) return "just now";
        const diffMins = Math.floor(diffSecs / 60);
        if (diffMins < 60) return `${diffMins}m ago`;
        const diffHours = Math.floor(diffMins / 60);
        if (diffHours < 24) return `${diffHours}h ago`;
        const diffDays = Math.floor(diffHours / 24);
        if (diffDays < 30) return `${diffDays}d ago`;
        const diffMonths = Math.floor(diffDays / 30);
        if (diffMonths < 12) return `${diffMonths}mo ago`;
        return `${Math.floor(diffDays / 365)}y ago`;
    } catch {
        return "";
    }
}

function ActivityIcon({ kind }: { kind: ActivityKind }) {
    const style = KIND_STYLES[kind];
    if (style.stroke) {
        return (
            <svg className={`h-3.5 w-3.5 shrink-0 ${style.text}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={ICON_PATHS[kind]} />
            </svg>
        );
    }
    return (
        <svg className={`h-3.5 w-3.5 shrink-0 ${style.text}`} fill="currentColor" viewBox="0 0 24 24">
            <path d={ICON_PATHS[kind]} />
        </svg>
    );
}

function ActivityRow({ item }: { item: ActivityItem }) {
    const style = KIND_STYLES[item.kind];
    const timeAgo = formatTimeAgo(item.date);

    return (
        <a
            href={item.url}
            target={item.url.startsWith("http") ? "_blank" : undefined}
            rel={item.url.startsWith("http") ? "noopener noreferrer" : undefined}
            className={`group my-0.5 flex items-center justify-between gap-2.5 rounded-lg border border-transparent px-2.5 py-1.5 transition-all duration-200 hover:bg-white/[0.04] ${style.glow}`}
        >
            <div className="flex min-w-0 items-center gap-2">
                <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium tracking-wide ${style.bg} ${style.border} ${style.text}`}
                >
                    <ActivityIcon kind={item.kind} />
                    <span className="font-semibold">{item.label}</span>
                </span>
                <span className="truncate text-xs sm:text-sm text-slate-300 transition-colors group-hover:text-white">
                    {item.message}
                </span>
            </div>
            {timeAgo && (
                <span className="shrink-0 text-[11px] font-mono text-slate-500 transition-colors group-hover:text-slate-400">
                    {timeAgo}
                </span>
            )}
        </a>
    );
}

const FADE_MASK =
    "linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)";

export default function ActivityFeed() {
    const [items, setItems] = useState<ActivityItem[]>([]);
    const [status, setStatus] = useState<"loading" | "ready" | "empty" | "error">("loading");

    useEffect(() => {
        fetchActivityFeed(30)
            .then((data) => {
                setItems(data);
                setStatus(data.length > 0 ? "ready" : "empty");
            })
            .catch(() => setStatus("error"));
    }, []);

    if (status === "loading" || status === "empty" || status === "error") return null;

    // Fluid ambient drift regardless of list length
    const duration = Math.max(75, items.length * 4.5);

    return (
        <div className="border-t border-white/10 pt-4">
            <div className="mb-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                        Live Highlights & Activity
                    </p>
                </div>
                <span className="text-[11px] text-slate-500">
                    Auto-scrolling stream
                </span>
            </div>

            <div
                className="relative h-28 overflow-hidden rounded-xl border border-white/5 bg-black/20 backdrop-blur-sm px-1 py-1"
                style={{ maskImage: FADE_MASK, WebkitMaskImage: FADE_MASK } as CSSProperties}
            >
                <div
                    className="gh-ticker-track flex flex-col"
                    style={{ "--gh-duration": `${duration}s` } as CSSProperties}
                >
                    {items.map((item) => (
                        <ActivityRow key={`a-${item.id}`} item={item} />
                    ))}
                    {items.map((item) => (
                        <ActivityRow key={`b-${item.id}`} item={item} />
                    ))}
                </div>
            </div>
        </div>
    );
}
