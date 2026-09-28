import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type Accent = "sky" | "amber";

const ACCENT_CLASSES: Record<Accent, { link: string; quote: string; code: string }> = {
    sky: {
        link: "text-sky-400 hover:text-sky-300 decoration-sky-400/30 hover:decoration-sky-300/50",
        quote: "border-sky-500/50 bg-sky-500/5",
        code: "text-sky-300",
    },
    amber: {
        link: "text-amber-400 hover:text-amber-300 decoration-amber-400/30 hover:decoration-amber-300/50",
        quote: "border-amber-500/50 bg-amber-500/5",
        code: "text-amber-300",
    },
};

function normalizeMarkdown(raw: string): string {
    if (!raw) return "";
    // Fix multi-line or wrapped image URLs: ![alt](https://... \n ... )
    const cleaned = raw.replace(/!\[([\s\S]*?)\]\((https?:\/\/[^)]+)\)/g, (_, alt, u) => {
        return `\n\n![${alt.trim()}](${u.replace(/\s+/g, "")})\n\n`;
    });

    // Un-indent accidentally indented lines that trigger code blocks (unless in fenced block)
    const lines = cleaned.split("\n");
    let inFence = false;
    const fixedLines = lines.map((line) => {
        if (line.trim().startsWith("```")) {
            inFence = !inFence;
            return line;
        }
        if (!inFence) {
            return line.replace(/^[ ]{2,4}(?!\*|\-|\d+\.)/, "");
        }
        return line;
    });

    return fixedLines.join("\n");
}

export default function MarkdownContent({
    content,
    accent = "sky",
    className,
}: {
    content: string;
    accent?: Accent;
    className?: string;
}) {
    const accentClasses = ACCENT_CLASSES[accent];
    let imageCounter = 0;

    return (
        <div className={`${className || ""} after:content-[''] after:table after:clear-both`}>
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                    h1: ({ children }) => (
                        <h1 className="mb-6 mt-10 clear-both text-2xl font-bold text-white first:mt-0 sm:text-3xl">{children}</h1>
                    ),
                    h2: ({ children }) => (
                        <h2 className="mb-4 mt-8 clear-both border-b border-white/10 pb-2 text-xl font-bold text-white sm:text-2xl">
                            {children}
                        </h2>
                    ),
                    h3: ({ children }) => (
                        <h3 className="mb-3 mt-6 clear-both text-lg font-semibold text-white">{children}</h3>
                    ),
                    p: ({ children }) => <p className="mb-4 leading-relaxed text-slate-300">{children}</p>,
                    a: ({ href, children }) => (
                        <a
                            href={href}
                            target={href?.startsWith("http") ? "_blank" : undefined}
                            rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
                            className={`underline underline-offset-2 transition-colors ${accentClasses.link}`}
                        >
                            {children}
                        </a>
                    ),
                    ul: ({ children }) => (
                        <ul className="mb-4 ml-6 list-outside list-disc space-y-2 text-slate-300">{children}</ul>
                    ),
                    ol: ({ children }) => (
                        <ol className="mb-4 ml-6 list-outside list-decimal space-y-2 text-slate-300">{children}</ol>
                    ),
                    li: ({ children }) => <li className="pl-2">{children}</li>,
                    blockquote: ({ children }) => (
                        <blockquote className={`my-4 rounded-r-lg border-l-4 py-3 pl-5 pr-4 italic text-slate-300 ${accentClasses.quote}`}>
                            {children}
                        </blockquote>
                    ),
                    code: ({ className: codeClassName, children }) => {
                        const isInline = !codeClassName;
                        if (isInline) {
                            return (
                                <code className={`rounded bg-white/10 px-1.5 py-0.5 font-mono text-sm ${accentClasses.code}`}>
                                    {children}
                                </code>
                            );
                        }
                        return <code className={`${codeClassName} text-sm`}>{children}</code>;
                    },
                    pre: ({ children }) => (
                        <pre className="my-4 clear-both overflow-x-auto rounded-xl border border-white/10 bg-ink-900 p-4 text-sm">
                            {children}
                        </pre>
                    ),
                    img: ({ src, alt }) => {
                        const idx = imageCounter++;
                        const altText = (alt || "").toLowerCase();

                        let align: "left" | "right" | "center" = idx % 2 === 0 ? "right" : "left";
                        if (altText.includes("left")) align = "left";
                        else if (altText.includes("right")) align = "right";
                        else if (altText.includes("center") || altText.includes("full")) align = "center";

                        if (align === "center") {
                            return (
                                <div className="my-6 clear-both flex justify-center">
                                    <img
                                        src={src}
                                        alt={alt || ""}
                                        className="max-h-[460px] w-auto max-w-full rounded-xl border border-white/10 object-contain shadow-lg"
                                        loading="lazy"
                                    />
                                </div>
                            );
                        }

                        const floatClass =
                            align === "right"
                                ? "sm:float-right sm:ml-6 sm:mb-4"
                                : "sm:float-left sm:mr-6 sm:mb-4";

                        return (
                            <div className={`my-4 sm:my-2 ${floatClass} w-full sm:w-[300px] md:w-[340px] max-w-full`}>
                                <img
                                    src={src}
                                    alt={alt || ""}
                                    className="w-full max-h-[360px] rounded-xl border border-white/10 object-cover shadow-2xl transition-transform duration-300 hover:scale-[1.02]"
                                    loading="lazy"
                                />
                            </div>
                        );
                    },
                    hr: () => <hr className="my-8 clear-both border-t border-white/10" />,
                    table: ({ children }) => (
                        <div className="my-4 overflow-x-auto rounded-lg border border-white/10">
                            <table className="w-full text-sm">{children}</table>
                        </div>
                    ),
                    thead: ({ children }) => <thead className="border-b border-white/10 bg-white/5">{children}</thead>,
                    th: ({ children }) => <th className="px-4 py-3 text-left font-semibold text-white">{children}</th>,
                    td: ({ children }) => <td className="border-t border-white/5 px-4 py-3 text-slate-300">{children}</td>,
                    strong: ({ children }) => <strong className="font-semibold text-white">{children}</strong>,
                    em: ({ children }) => <em className="italic text-slate-200">{children}</em>,
                }}
            >
                {normalizeMarkdown(content)}
            </ReactMarkdown>
        </div>
    );
}
