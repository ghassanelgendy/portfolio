import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { fetchRecentCommits, type GitHubActivityItem } from "../../services/github";
import { cn } from "../../lib/utils";

const GITHUB_PROFILE_URL = "https://github.com/ghassanelgendy";
const AUTOPLAY_MS = 4500;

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
    const [status, setStatus] = useState<"loading" | "ready" | "empty" | "error">("loading");
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);
    const prefersReducedMotion =
        typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    useEffect(() => {
        fetchRecentCommits(8)
            .then((data) => {
                setItems(data);
                setStatus(data.length > 0 ? "ready" : "empty");
            })
            .catch(() => setStatus("error"));
    }, []);

    useEffect(() => {
        if (status !== "ready" || items.length <= 1 || isPaused || prefersReducedMotion) return;
        const timer = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % items.length);
        }, AUTOPLAY_MS);
        return () => clearInterval(timer);
    }, [status, items.length, isPaused, prefersReducedMotion]);

    useEffect(() => {
        const el = cardRef.current;
        if (!el) return;
        if (prefersReducedMotion) return;
        gsap.fromTo(el, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" });
    }, [activeIndex, prefersReducedMotion]);

    const goTo = (index: number) => {
        setActiveIndex(((index % items.length) + items.length) % items.length);
    };

    return (
        <section className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">Live from GitHub</p>
                    <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">What I&apos;m building right now</h2>
                </div>
                <a
                    href={GITHUB_PROFILE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-sky-400/50 hover:text-white"
                >
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    Full activity
                </a>
            </div>

            <div
                className="mt-6"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
            >
                {status === "loading" && (
                    <div className="h-32 animate-pulse rounded-2xl border border-white/10 bg-black/20" />
                )}

                {status === "error" && (
                    <div className="rounded-2xl border border-white/10 bg-black/20 p-6 text-sm text-slate-400">
                        Couldn&apos;t reach GitHub right now.{" "}
                        <a href={GITHUB_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:text-sky-300">
                            View the profile directly
                        </a>
                        .
                    </div>
                )}

                {status === "empty" && (
                    <div className="rounded-2xl border border-white/10 bg-black/20 p-6 text-sm text-slate-400">
                        No recent public activity to show.
                    </div>
                )}

                {status === "ready" && items[activeIndex] && (
                    <>
                        <a
                            href={items[activeIndex].url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block"
                        >
                            <div
                                ref={cardRef}
                                className="glass rounded-2xl border border-white/10 p-6 transition hover:border-sky-400/40"
                            >
                                <div className="flex items-center justify-between gap-3">
                                    <span className="inline-flex items-center gap-2 rounded-full bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300">
                                        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 3v12m0 0a3 3 0 103 3m-3-3a3 3 0 11-3 3m12-13v6a3 3 0 01-3 3H9m6-9a3 3 0 100-6 3 3 0 000 6z" />
                                        </svg>
                                        {items[activeIndex].repo}
                                    </span>
                                    <span className="text-xs text-slate-500">{formatRelativeTime(items[activeIndex].date)}</span>
                                </div>
                                <p className="mt-4 text-base text-slate-100 sm:text-lg">
                                    {items[activeIndex].message}
                                </p>
                            </div>
                        </a>

                        {items.length > 1 && (
                            <div className="mt-4 flex justify-center gap-2">
                                {items.map((item, index) => (
                                    <button
                                        key={item.id}
                                        onClick={() => goTo(index)}
                                        aria-label={`Show commit ${index + 1}`}
                                        className={cn(
                                            "h-1.5 rounded-full transition-all",
                                            index === activeIndex ? "w-6 bg-sky-400" : "w-1.5 bg-white/20 hover:bg-white/40"
                                        )}
                                    />
                                ))}
                            </div>
                        )}
                    </>
                )}
            </div>
        </section>
    );
}
