import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "../../lib/utils";

// One list style for the whole site: [lead | main | trail], hairline-ruled, mono meta, display titles.
// Used by Projects, Blog, Toolbox, Experience, Skills and the Home lists.

const LEAD_WIDTHS = {
    sm: "sm:grid-cols-[2.5rem_minmax(0,1fr)_auto]",
    md: "sm:grid-cols-[11rem_minmax(0,1fr)_auto]",
    lg: "sm:grid-cols-[12rem_minmax(0,1fr)_auto]",
    // artwork column (certificates, badges): side by side at every width
    art: "grid-cols-[4.5rem_minmax(0,1fr)_auto] gap-x-4",
} as const;

type RowProps = {
    /** Left column: a date, number, period, category or artwork. */
    lead?: ReactNode;
    /** "mono" (default) is small and dim; "strong" is a normal-weight label, for group names. */
    leadTone?: "mono" | "strong";
    leadWidth?: keyof typeof LEAD_WIDTHS;
    /** Smaller title and tighter padding for dense lists (certificates, badges). */
    compact?: boolean;
    title?: ReactNode;
    description?: ReactNode;
    clampDescription?: boolean;
    /** Mono line under the description: tags, issuer, school... */
    meta?: ReactNode;
    /** Right column: read time, links, "Verify ↗"... */
    trail?: ReactNode;
    /** Extra content under the description (for example a list of roles). */
    children?: ReactNode;
    /** Make the whole row clickable. */
    to?: string;
    href?: string;
    onClick?: () => void;
    ariaLabel?: string;
    className?: string;
};

export function Row({
    lead,
    leadTone = "mono",
    leadWidth = "md",
    compact = false,
    title,
    description,
    clampDescription = false,
    meta,
    trail,
    children,
    to,
    href,
    onClick,
    ariaLabel,
    className,
}: RowProps) {
    const interactive = Boolean(to || href || onClick);
    const hasLead = lead !== undefined && lead !== null;

    const body = (
        <>
            {hasLead && (
                <span
                    className={cn(
                        "block",
                        leadTone === "mono"
                            ? "font-mono text-xs leading-relaxed text-faint sm:pt-1.5"
                            : "pt-0.5 font-medium text-fg"
                    )}
                >
                    {lead}
                </span>
            )}
            <span className="block min-w-0">
                {title && (
                    <span
                        className={cn(
                            "font-display block font-bold leading-tight tracking-tight text-fg",
                            compact ? "text-base sm:text-lg" : "text-xl sm:text-[1.375rem]",
                            interactive && "transition-colors group-hover:text-signal"
                        )}
                    >
                        {title}
                    </span>
                )}
                {description && (
                    <span
                        className={cn(
                            "block max-w-2xl leading-relaxed text-dim",
                            title && "mt-1.5",
                            clampDescription && "sm:line-clamp-2"
                        )}
                    >
                        {description}
                    </span>
                )}
                {children}
                {meta && <span className="mt-2 block font-mono text-xs leading-relaxed text-faint">{meta}</span>}
            </span>
            {trail !== undefined && trail !== null && (
                <span className="block font-mono text-xs text-faint sm:pt-1.5 sm:text-right">{trail}</span>
            )}
        </>
    );

    const grid = cn(
        "grid gap-x-8 gap-y-1.5 pl-1 pr-2",
        compact ? "py-3.5" : "py-5",
        hasLead ? LEAD_WIDTHS[leadWidth] : "sm:grid-cols-[minmax(0,1fr)_auto]",
        className
    );

    return (
        <li data-reveal className="border-b border-line">
            {to ? (
                <Link to={to} aria-label={ariaLabel} className={cn("sweep group", grid)}>
                    {body}
                </Link>
            ) : href ? (
                <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={ariaLabel}
                    className={cn("sweep group", grid)}
                >
                    {body}
                </a>
            ) : onClick ? (
                <button type="button" onClick={onClick} aria-label={ariaLabel} className={cn("sweep group w-full text-left", grid)}>
                    {body}
                </button>
            ) : (
                <div className={grid}>{body}</div>
            )}
        </li>
    );
}

/** Ruled list wrapper. Use `columns={2}` for compact items (certificates, badges). */
export function RowList({ children, columns = 1, className }: { children: ReactNode; columns?: 1 | 2; className?: string }) {
    return (
        <ul className={cn("border-t border-line", columns === 2 && "grid md:grid-cols-2 md:gap-x-10", className)}>{children}</ul>
    );
}

/** Group heading with a count: months, categories, "Badges"... */
export function ListGroup({ label, count, children }: { label: string; count?: number; children: ReactNode }) {
    return (
        <section>
            <h2 className="label mb-1 pb-3">
                {label}
                {count !== undefined && <span className="ml-2 text-faint">{count}</span>}
            </h2>
            {children}
        </section>
    );
}
