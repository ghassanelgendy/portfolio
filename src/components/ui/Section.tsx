import type { ReactNode } from "react";

// Numbered section: mono index label in a left rail, content on the right from md up.
export default function Section({ index, label, children }: { index: string; label: string; children: ReactNode }) {
    return (
        <section className="grid grid-cols-1 gap-6 border-t border-line pt-8 md:grid-cols-12 md:gap-8">
            <p data-reveal className="label md:col-span-3">
                <span className="text-signal">{index}</span> / {label}
            </p>
            <div className="min-w-0 md:col-span-9">{children}</div>
        </section>
    );
}
