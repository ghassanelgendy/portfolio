import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

// Kept for call-site compatibility; both accents now render with the site's single signal colour.
type Accent = "sky" | "amber";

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
            return line.replace(/^[ ]{2,4}(?!\*|-|\d+\.)/, "");
        }
        return line;
    });

    return fixedLines.join("\n");
}

export default function MarkdownContent({
    content,
    className,
    variant = "default",
}: {
    content: string;
    accent?: Accent;
    className?: string;
    // "post": long-form reading style (serif body, higher contrast, centred captioned images)
    variant?: "default" | "post";
}) {
    let imageCounter = 0;
    const isPost = variant === "post";

    return (
        <div className={`${className || ""} after:content-[''] after:table after:clear-both`}>
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                    h1: ({ children }) => (
                        <h1 className="font-display mb-6 mt-12 clear-both text-2xl font-bold tracking-tight text-fg first:mt-0 sm:text-3xl">{children}</h1>
                    ),
                    h2: ({ children }) => (
                        <h2 className={isPost ? "font-display mb-5 mt-14 clear-both text-2xl font-bold tracking-tight text-fg sm:text-3xl" : "font-display mb-4 mt-12 clear-both text-xl font-bold tracking-tight text-fg sm:text-2xl"}>
                            {children}
                        </h2>
                    ),
                    h3: ({ children }) => (
                        <h3 className={isPost ? "font-display mb-3 mt-10 clear-both text-xl font-bold tracking-tight text-fg sm:text-2xl" : "mb-3 mt-8 clear-both text-lg font-semibold text-fg"}>{children}</h3>
                    ),
                    p: ({ children }) => (
                        <p className={isPost ? "mb-7 font-serif text-[1.1875rem] leading-[1.85] text-fg/90 sm:text-[1.3125rem]" : "mb-5 text-[1.0625rem] leading-[1.75] text-dim"}>{children}</p>
                    ),
                    a: ({ href, children }) => (
                        <a
                            href={href}
                            target={href?.startsWith("http") ? "_blank" : undefined}
                            rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="link text-fg"
                        >
                            {children}
                        </a>
                    ),
                    ul: ({ children }) => (
                        <ul className={isPost ? "mb-7 ml-6 list-outside list-disc space-y-3 font-serif text-[1.1875rem] leading-[1.8] text-fg/90 marker:text-signal sm:text-[1.3125rem]" : "mb-5 ml-6 list-outside list-disc space-y-2 text-[1.0625rem] leading-[1.7] text-dim marker:text-faint"}>{children}</ul>
                    ),
                    ol: ({ children }) => (
                        <ol className={isPost ? "mb-7 ml-6 list-outside list-decimal space-y-3 font-serif text-[1.1875rem] leading-[1.8] text-fg/90 marker:font-mono marker:text-signal sm:text-[1.3125rem]" : "mb-5 ml-6 list-outside list-decimal space-y-2 text-[1.0625rem] leading-[1.7] text-dim marker:font-mono marker:text-faint"}>{children}</ol>
                    ),
                    li: ({ children }) => <li className="pl-2">{children}</li>,
                    blockquote: ({ children }) => (
                        <blockquote className={isPost ? "my-10 border-l-4 border-signal py-1 pl-6 font-serif text-2xl italic leading-snug text-fg [&_p]:mb-0 [&_p]:text-2xl [&_p]:italic [&_p]:leading-snug [&_p]:text-fg" : "my-8 border-l-2 border-signal py-1 pl-6 text-lg text-fg [&_p]:text-fg"}>
                            {children}
                        </blockquote>
                    ),
                    code: ({ className: codeClassName, children }) => {
                        const isInline = !codeClassName;
                        if (isInline) {
                            return (
                                <code className="border border-line bg-canvas px-1.5 py-0.5 font-mono text-[0.85em] text-fg">
                                    {children}
                                </code>
                            );
                        }
                        return <code className={`${codeClassName} text-sm`}>{children}</code>;
                    },
                    pre: ({ children }) => (
                        <pre className="my-6 clear-both overflow-x-auto border border-line bg-canvas p-4 font-mono text-sm leading-relaxed text-fg">
                            {children}
                        </pre>
                    ),
                    img: ({ src, alt }) => {
                        const idx = imageCounter++;
                        const altText = (alt || "").toLowerCase();

                        // Post variant: centred figure with the alt text as a caption, unless left/right is requested
                        if (isPost && !/\b(left|right)\b/.test(altText)) {
                            const caption = /^(center|full)$/.test(altText.trim()) ? "" : (alt || "").trim();
                            return (
                                <span className="my-10 block clear-both">
                                    <img
                                        src={src}
                                        alt={alt || ""}
                                        className="mx-auto max-h-[520px] w-auto max-w-full border border-line object-contain"
                                        loading="lazy"
                                    />
                                    {caption && <span className="mt-3 block text-center font-mono text-xs text-faint">{caption}</span>}
                                </span>
                            );
                        }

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
                                        className="max-h-[460px] w-auto max-w-full border border-line object-contain"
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
                                    className="max-h-[360px] w-full border border-line object-cover"
                                    loading="lazy"
                                />
                            </div>
                        );
                    },
                    hr: () => <hr className="my-10 clear-both border-t border-line" />,
                    table: ({ children }) => (
                        <div className="my-6 overflow-x-auto border border-line">
                            <table className="w-full text-sm">{children}</table>
                        </div>
                    ),
                    thead: ({ children }) => <thead className="border-b border-line">{children}</thead>,
                    th: ({ children }) => <th className="label px-4 py-3 text-left font-normal">{children}</th>,
                    td: ({ children }) => <td className="border-t border-line px-4 py-3 text-dim">{children}</td>,
                    strong: ({ children }) => <strong className="font-semibold text-fg">{children}</strong>,
                    em: ({ children }) => <em className="italic text-fg">{children}</em>,
                }}
            >
                {normalizeMarkdown(content)}
            </ReactMarkdown>
        </div>
    );
}
