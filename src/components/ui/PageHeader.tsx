import type { ReactNode } from "react";

type PageHeaderProps = {
    index: string;
    label: string;
    title: ReactNode;
    children?: ReactNode;
};

// Shared top-of-page block: numbered mono label, expanded headline, short lede.
export default function PageHeader({ index, label, title, children }: PageHeaderProps) {
    return (
        <header className="border-b border-line pb-10">
            <p data-reveal className="label">
                <span className="text-signal">{index}</span> / {label}
            </p>
            <h1 className="font-display mt-5 max-w-4xl text-4xl font-bold leading-[1.02] tracking-tight text-fg sm:text-6xl">
                <span className="mask-line" data-reveal="mask">
                    <span>{title}</span>
                </span>
            </h1>
            {children && (
                <div data-reveal className="mt-6 max-w-2xl text-lg leading-relaxed text-dim">
                    {children}
                </div>
            )}
        </header>
    );
}
