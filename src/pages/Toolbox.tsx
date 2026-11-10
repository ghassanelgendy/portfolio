import { useEffect, useState } from 'react';
import { getSupabase } from '../lib/supabase';
import PageHeader from '../components/ui/PageHeader';
import TagFilter from '../components/ui/TagFilter';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import type { Database } from '../types/database.types';

type ResourceRow = Database['public']['Tables']['resources']['Row'];

const KIND_LABELS: Record<string, string> = {
    tool: 'Tool',
    resource: 'Resource',
    course: 'Course',
    article: 'Article',
    repo: 'Repo',
};

function hostname(url: string): string {
    try {
        return new URL(url).hostname.replace(/^www\./, '');
    } catch {
        return url;
    }
}

export default function Toolbox() {
    useDocumentMeta({
        title: 'Toolbox',
        description: 'Tools, resources and links I have found useful in cloud, DevOps, security and homelab work.',
        canonicalPath: '/toolbox',
    });

    const [items, setItems] = useState<ResourceRow[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedTags, setSelectedTags] = useState<string[]>([]);

    useEffect(() => {
        (async () => {
            try {
                const { data, error } = await getSupabase()
                    .from('resources')
                    .select('*')
                    .eq('status', 'published')
                    .order('created_at', { ascending: false });
                if (error) {
                    // Table not created yet: show the empty state instead of an error
                    if (/schema cache|does not exist|relation/i.test(error.message)) return;
                    throw error;
                }
                setItems((data || []) as ResourceRow[]);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to load the toolbox');
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    const allTags = Array.from(
        new Set(items.flatMap((r) => (r.tags || []).map((t) => t.toLowerCase())))
    ).sort();

    const visible =
        selectedTags.length === 0
            ? items
            : items.filter((r) => (r.tags || []).some((t) => selectedTags.includes(t.toLowerCase())));

    const toggleTag = (tag: string) =>
        setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));

    return (
        <div className="pb-24">
            <PageHeader index="05" label="Toolbox" title="Tools I actually use.">
                Software, services and reading I found useful while building the Batcave homelab, cloud projects and
                security labs. Each one has a note on why it earned a place here.
            </PageHeader>

            <div className="mt-10">
                <TagFilter
                    tags={allTags}
                    selected={selectedTags}
                    onToggle={toggleTag}
                    onClear={() => setSelectedTags([])}
                />
            </div>

            {loading && <p className="label mt-12 animate-pulse">Loading…</p>}
            {error && <p className="mt-12 text-sm text-red-400">{error}</p>}
            {!loading && !error && visible.length === 0 && (
                <p className="mt-12 text-dim">Nothing here yet.</p>
            )}

            <ul className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2">
                {visible.map((r) => (
                    <li key={r.id} className="bg-canvas">
                        <a
                            href={r.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex h-full flex-col gap-3 p-6 transition-colors hover:bg-white/[0.03]"
                        >
                            <div className="flex items-baseline justify-between gap-4">
                                <span className="label">{KIND_LABELS[r.kind] ?? r.kind}</span>
                                <span className="font-mono text-xs text-dim">{hostname(r.url)}</span>
                            </div>
                            <h2 className="font-display text-xl font-bold text-fg group-hover:text-signal">
                                {r.title} <span aria-hidden="true">↗</span>
                            </h2>
                            {r.description && <p className="text-sm leading-relaxed text-dim">{r.description}</p>}
                            {r.tags && r.tags.length > 0 && (
                                <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                                    {r.tags.map((t) => (
                                        <span key={t} className="border border-line px-2 py-0.5 font-mono text-xs text-dim">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}
