import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { fetchActivityFeed, type ActivityItem, type ActivityKind } from "../../services/activity";

// Endless `tail -f` of recent activity, typed VS Code "Power Mode" style: sparks fly off
// the caret, a level meter jumps with each keystroke, and older lines scroll off the top.

const KINDS: Record<ActivityKind, { label: string; color: string; text: string }> = {
    commit: { label: "commit", color: "#ff6b2c", text: "text-signal" },
    project: { label: "project", color: "#5cc8ff", text: "text-tone-blue" },
    blog: { label: "post", color: "#ffc53d", text: "text-tone-yellow" },
    cert: { label: "cert", color: "#3ddc97", text: "text-tone-green" },
};

const ROWS = 7;
const ROW_HEIGHT = 32;
const POOL = 20;
const MAX_CHARS = 58;
const METER_BARS = 7;

type Line = { item: ActivityItem; text: string };
type Row = { key: number; line: Line };
type Particle = { x: number; y: number; vx: number; vy: number; life: number; size: number; color: string };

function toLine(item: ActivityItem): Line {
    const raw = item.kind === "commit" ? `${item.label}: ${item.message}` : item.message;
    const text = raw.length > MAX_CHARS ? `${raw.slice(0, MAX_CHARS - 1).trimEnd()}…` : raw;
    return { item, text };
}

function formatDay(value: string) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "-- --- --";
    return date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "2-digit" });
}

const prefersReducedMotion = () =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function PowerFeed() {
    const [pool, setPool] = useState<Line[] | null>(null);
    const [rows, setRows] = useState<Row[]>([]);
    const [typed, setTyped] = useState(0);
    const [reduced] = useState(prefersReducedMotion);

    const panelRef = useRef<HTMLDivElement>(null);
    const listRef = useRef<HTMLOListElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const caretRef = useRef<HTMLSpanElement>(null);
    const barsRef = useRef<(HTMLSpanElement | null)[]>([]);
    const particlesRef = useRef<Particle[]>([]);
    const frameRef = useRef(0);
    const visibleRef = useRef(true);
    const firstKeyRef = useRef<number | null>(null);

    useEffect(() => {
        fetchActivityFeed(30)
            .then((data) => {
                // Round-robin feed: keep the mix across sources, newest first
                const mixed = data.slice(0, POOL).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
                const lines = mixed.map(toLine);
                setPool(lines);
                if (prefersReducedMotion()) {
                    setRows(lines.slice(0, ROWS).map((line, i) => ({ key: i, line })));
                }
            })
            .catch(() => setPool([]));
    }, []);

    // Only type while the panel is on screen and the tab is visible
    useEffect(() => {
        const panel = panelRef.current;
        if (!panel) return;
        const io = new IntersectionObserver(([entry]) => {
            visibleRef.current = entry.isIntersecting;
        });
        io.observe(panel);
        return () => io.disconnect();
    }, []);

    // Keep the canvas matched to the panel at device resolution
    useEffect(() => {
        const panel = panelRef.current;
        const canvas = canvasRef.current;
        if (!panel || !canvas || reduced) return;
        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = panel.clientWidth * dpr;
            canvas.height = panel.clientHeight * dpr;
            canvas.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(panel);
        return () => ro.disconnect();
    }, [reduced]);

    useEffect(() => () => cancelAnimationFrame(frameRef.current), []);

    // Endless typing loop: finish a line, append the next one from the pool, wrap around forever
    useEffect(() => {
        if (!pool || pool.length === 0 || reduced) return;

        let next = 0;
        let seq = 0;
        let char = 0;
        let window_: Row[] = [];
        let timer = 0;

        const settleMeter = () => {
            barsRef.current.forEach((bar) => {
                if (bar) bar.style.height = "12%";
            });
        };

        const pushLine = () => {
            window_ = [...window_, { key: seq++, line: pool[next] }].slice(-ROWS);
            next = (next + 1) % pool.length;
            char = 0;
            setRows(window_);
            setTyped(0);
        };

        const step = () => {
            if (!visibleRef.current || document.hidden) {
                timer = window.setTimeout(step, 400);
                return;
            }
            const current = window_[window_.length - 1].line;
            if (char < current.text.length) {
                char++;
                setTyped(char);
                timer = window.setTimeout(step, 16 + Math.random() * 36);
                return;
            }
            panelRef.current?.animate(
                [
                    { transform: "translate(0, 0)" },
                    { transform: "translate(-3px, 2px)" },
                    { transform: "translate(2px, -2px)" },
                    { transform: "translate(0, 0)" },
                ],
                { duration: 160, easing: "ease-out" }
            );
            settleMeter();
            timer = window.setTimeout(() => {
                pushLine();
                timer = window.setTimeout(step, 120);
            }, 420);
        };

        // Start mid-stream: earlier lines already printed, the next one types in
        window_ = pool.slice(0, Math.min(ROWS - 1, pool.length - 1)).map((line) => ({ key: seq++, line }));
        next = window_.length % pool.length;
        pushLine();
        timer = window.setTimeout(step, 500);
        return () => window.clearTimeout(timer);
    }, [pool, reduced]);

    // When the oldest line drops off, glide the list up by one row instead of jumping
    useLayoutEffect(() => {
        const first = rows[0]?.key ?? null;
        const previous = firstKeyRef.current;
        firstKeyRef.current = first;
        if (reduced || previous === null || first === null || first === previous) return;
        listRef.current?.animate(
            [{ transform: `translateY(${ROW_HEIGHT}px)` }, { transform: "translateY(0)" }],
            { duration: 320, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" }
        );
    }, [rows, reduced]);

    // Sparks and meter kick on every typed character
    useLayoutEffect(() => {
        if (reduced || typed === 0 || rows.length === 0) return;
        const canvas = canvasRef.current;
        const caret = caretRef.current;
        const panel = panelRef.current;
        if (!canvas || !caret || !panel) return;

        const color = KINDS[rows[rows.length - 1].line.item.kind].color;

        barsRef.current.forEach((bar) => {
            if (!bar) return;
            bar.style.height = `${25 + Math.random() * 75}%`;
            bar.style.backgroundColor = color;
        });

        const panelBox = panel.getBoundingClientRect();
        const caretBox = caret.getBoundingClientRect();
        const x = caretBox.left - panelBox.left;
        const y = caretBox.top - panelBox.top + caretBox.height / 2;

        for (let i = 0; i < 6; i++) {
            particlesRef.current.push({
                x,
                y,
                vx: (Math.random() - 0.5) * 4.5,
                vy: -Math.random() * 4 - 0.8,
                life: 1,
                size: 1.5 + Math.random() * 2.5,
                color,
            });
        }

        if (frameRef.current) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            const alive: Particle[] = [];
            for (const p of particlesRef.current) {
                p.vy += 0.22;
                p.x += p.vx;
                p.y += p.vy;
                p.life -= 0.028;
                if (p.life <= 0) continue;
                ctx.globalAlpha = p.life;
                ctx.fillStyle = p.color;
                ctx.fillRect(p.x, p.y, p.size, p.size);
                alive.push(p);
            }
            ctx.globalAlpha = 1;
            particlesRef.current = alive;
            frameRef.current = alive.length > 0 ? requestAnimationFrame(draw) : 0;
        };
        frameRef.current = requestAnimationFrame(draw);
    }, [typed, rows, reduced]);

    return (
        <div ref={panelRef} className="relative border border-line bg-raised">
            <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
                <p className="font-mono text-xs text-dim">
                    <span className="text-signal">$</span> tail -f activity.log
                </p>
                <div aria-hidden className="flex h-4 items-end gap-[3px]">
                    {Array.from({ length: METER_BARS }).map((_, i) => (
                        <span
                            key={i}
                            ref={(el) => {
                                barsRef.current[i] = el;
                            }}
                            className="w-[3px] bg-line transition-[height,background-color] duration-150 ease-out"
                            style={{ height: "12%" }}
                        />
                    ))}
                </div>
            </div>

            <div
                className="overflow-hidden px-4 py-2"
                style={{
                    height: ROWS * ROW_HEIGHT + 16,
                    maskImage: "linear-gradient(to bottom, transparent 0, black 28px)",
                    WebkitMaskImage: "linear-gradient(to bottom, transparent 0, black 28px)",
                }}
            >
                {pool?.length === 0 && <p className="flex h-8 items-center font-mono text-xs text-dim">Nothing logged yet.</p>}
                {/* Rows sit at the bottom so new lines always arrive in the same place */}
                <ol
                    ref={listRef}
                    aria-label="Recent activity"
                    className="flex h-full flex-col justify-end font-mono text-xs"
                >
                    {rows.map((row, i) => {
                        const kind = KINDS[row.line.item.kind];
                        const isCurrent = !reduced && i === rows.length - 1;
                        const text = isCurrent ? row.line.text.slice(0, typed) : row.line.text;
                        const external = row.line.item.url.startsWith("http");
                        const rowClass = "group flex h-8 shrink-0 items-center gap-3 whitespace-nowrap";
                        const content = (
                            <>
                                <span className="w-[4.5rem] shrink-0 text-faint">{formatDay(row.line.item.date)}</span>
                                <span className={`w-12 shrink-0 ${kind.text}`}>{kind.label}</span>
                                <span className="min-w-0 flex-1 truncate font-sans text-[0.9rem] text-fg group-hover:underline">
                                    {text}
                                    {isCurrent && (
                                        <span
                                            ref={caretRef}
                                            className={`caret ml-px inline-block h-[1.05em] w-[0.5em] translate-y-[0.15em] ${typed < row.line.text.length ? "is-typing" : ""}`}
                                            style={{ backgroundColor: kind.color }}
                                        />
                                    )}
                                </span>
                            </>
                        );
                        return (
                            <li key={row.key}>
                                {external ? (
                                    <a href={row.line.item.url} target="_blank" rel="noopener noreferrer" className={rowClass}>
                                        {content}
                                    </a>
                                ) : (
                                    <Link to={row.line.item.url} className={rowClass}>
                                        {content}
                                    </Link>
                                )}
                            </li>
                        );
                    })}
                </ol>
            </div>

            <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />
        </div>
    );
}
