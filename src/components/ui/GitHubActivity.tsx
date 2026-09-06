import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { fetchRecentCommits, type GitHubActivityItem } from "../../services/github";
import { cn } from "../../lib/utils";

const DISMISS_KEY = "gh-toast-dismissed";
const HOLD_MS = 6000;
const EXIT_MS = 400;
const GAP_MS = 900;
const INITIAL_DELAY_MS = 2000;

function formatRelativeTime(dateStr: string): string {
    const diffMs = Date.now() - new Date(dateStr).getTime();
    const minutes = Math.floor(diffMs / 60000);
    if (minutes < 1) return "just now";
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days < 30) return `${days}d ago`;
    const months = Math.floor(days / 30);
    return `${months}mo ago`;
}

export default function GitHubActivity() {
    const [items, setItems] = useState<GitHubActivityItem[]>([]);
    const [activeIndex, setActiveIndex] = useState(0);
    const [visible, setVisible] = useState(false);
    const [dismissed, setDismissed] = useState(
        () => typeof window !== "undefined" && sessionStorage.getItem(DISMISS_KEY) === "1"
    );
    const jiggleRef = useRef<HTMLDivElement>(null);
    const prefersReducedMotion =
        typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    useEffect(() => {
        if (dismissed) return;
        fetchRecentCommits(10)
            .then(setItems)
            .catch(() => setItems([]));
    }, [dismissed]);

    // Self-scheduling cycle: appear, hold, disappear, wait, advance, repeat.
    useEffect(() => {
        if (dismissed || items.length === 0) return;
        let cancelled = false;
        let index = 0;
        const timers: ReturnType<typeof setTimeout>[] = [];

        const showNext = () => {
            if (cancelled) return;
            setActiveIndex(index);
            setVisible(true);
            timers.push(
                setTimeout(() => {
                    if (cancelled) return;
                    setVisible(false);
                    timers.push(
                        setTimeout(() => {
                            if (cancelled) return;
                            index = (index + 1) % items.length;
                            showNext();
                        }, EXIT_MS + GAP_MS)
                    );
                }, HOLD_MS)
            );
        };

        timers.push(setTimeout(showNext, INITIAL_DELAY_MS));

        return () => {
            cancelled = true;
            timers.forEach(clearTimeout);
        };
    }, [items, dismissed]);

    useEffect(() => {
        if (!visible || prefersReducedMotion) return;
        const el = jiggleRef.current;
        if (!el) return;
        gsap.fromTo(
            el,
            { rotate: 0 },
            { keyframes: { rotate: [0, -4, 4, -2, 2, 0] }, duration: 0.6, ease: "power1.out" }
        );
    }, [visible, activeIndex, prefersReducedMotion]);

    const handleDismiss = () => {
        setVisible(false);
        setDismissed(true);
        try {
            sessionStorage.setItem(DISMISS_KEY, "1");
        } catch {
            // sessionStorage unavailable; dismissal just won't persist across reloads
        }
    };

    if (dismissed || items.length === 0) return null;

    const item = items[activeIndex];
    if (!item) return null;

    return (
        <div
            className={cn(
                "fixed bottom-4 right-4 z-40 w-[calc(100vw-2rem)] max-w-xs transition-all duration-500 ease-out sm:bottom-6 sm:right-6",
                visible ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-6 scale-90 opacity-0"
            )}
        >
            <div ref={jiggleRef} className="glass relative rounded-2xl border border-white/10 p-4 shadow-2xl shadow-black/30">
                <button
                    onClick={handleDismiss}
                    aria-label="Dismiss GitHub activity"
                    className="absolute right-2 top-2 rounded-full p-1 text-slate-500 transition hover:bg-white/10 hover:text-white"
                >
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <a href={item.url} target="_blank" rel="noopener noreferrer" className="block pr-5">
                    <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-500/10 text-sky-300">
                            <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                            </svg>
                        </span>
                        <p className="text-xs font-medium text-slate-300">
                            Pushed to <span className="text-sky-300">{item.repo}</span>
                        </p>
                    </div>
                    <p className="mt-2 text-sm text-slate-100 line-clamp-2">{item.message}</p>
                    <p className="mt-1.5 text-[11px] text-slate-500">{formatRelativeTime(item.date)}</p>
                </a>

                {items.length > 1 && (
                    <div className="mt-3 flex gap-1">
                        {items.map((it, index) => (
                            <span
                                key={it.id}
                                className={cn(
                                    "h-1 flex-1 rounded-full transition-colors",
                                    index === activeIndex ? "bg-sky-400" : "bg-white/10"
                                )}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
