import { useEffect, useMemo, useState } from 'react';
import { getSupabase } from '../lib/supabase';
import PageHeader from '../components/ui/PageHeader';
import TagFilter from '../components/ui/TagFilter';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { cn } from '../lib/utils';
import type { Database } from '../types/database.types';

type ResourceRow = Database['public']['Tables']['resources']['Row'];

// Categories show in this order; anything new is added alphabetically, "Other" last.
const CATEGORY_ORDER = [
    'AI & agents',
    'Automation',
    'Cloud & DevOps',
    'Networking & access',
    'Self-hosted apps',
    'Smart home & IoT',
];

const KIND_LABELS: Record<string, string> = {
    tool: 'Tool',
    resource: 'Resource',
    course: 'Course',
    article: 'Article',
    repo: 'Repo',
};

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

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
        description: 'A directory of the tools and resources I use for cloud, automation, AI agents, networking and homelab work.',
        canonicalPath: '/toolbox',
    });

    const [items, setItems] = useState<ResourceRow[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [query, setQuery] = useState('');
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [activeCat, setActiveCat] = useState<string | null>(null);

    useEffect(() => {
        (async () => {
            try {
                const { data, error } = await getSupabase()
                    .from('resources')
                    .select('*')
                    .eq('status', 'published')
                    .order('title', { ascending: true });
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

    const allTags = useMemo(
        () => Array.from(new Set(items.flatMap((r) => (r.tags || []).map((t) => t.toLowerCase())))).sort(),
        [items]
    );

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return items.filter((r) => {
            const matchesQuery =
                !q ||
                r.title.toLowerCase().includes(q) ||
                (r.description || '').toLowerCase().includes(q) ||
                (r.tags || []).some((t) => t.toLowerCase().includes(q));
            const matchesTags =
                selectedTags.length === 0 || (r.tags || []).some((t) => selectedTags.includes(t.toLowerCase()));
            return matchesQuery && matchesTags;
        });
    }, [items, query, selectedTags]);

    const groups = useMemo(() => {
        const map = new Map<string, ResourceRow[]>();
        filtered.forEach((r) => {
            const cat = (r.category || '').trim() || 'Other';
            map.set(cat, [...(map.get(cat) || []), r]);
        });
        const names = Array.from(map.keys()).sort((a, b) => {
            const ia = CATEGORY_ORDER.indexOf(a);
            const ib = CATEGORY_ORDER.indexOf(b);
            if (a === 'Other') return 1;
            if (b === 'Other') return -1;
            if (ia !== -1 && ib !== -1) return ia - ib;
            if (ia !== -1) return -1;
            if (ib !== -1) return 1;
            return a.localeCompare(b);
        });
        return names.map((name) => ({ name, id: `cat-${slugify(name)}`, rows: map.get(name)! }));
    }, [filtered]);

    const toggleTag = (tag: string) =>
        setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));

    const jump = (id: string, name: string) => {
        setActiveCat(name);
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
        <div className="pb-24">
            <PageHeader index="05" label="Toolbox" title="Tools I actually use.">
                A directory of the software, services and references behind my cloud, automation, AI agent and homelab
                work, each with a note on why it earned a place here.
            </PageHeader>

            <div className="mt-10 space-y-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <p className="label">
                        {filtered.length} {filtered.length === 1 ? 'entry' : 'entries'} in {groups.length}{' '}
                        {groups.length === 1 ? 'category' : 'categories'}
                    </p>
                    <input
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search tools, notes, tags"
                        aria-label="Search the toolbox"
                        className="w-full border-b border-line bg-transparent py-2 font-mono text-xs text-fg placeholder-faint focus:border-signal focus:outline-none sm:w-72"
                    />
                </div>
                <TagFilter tags={allTags} selected={selectedTags} onToggle={toggleTag} onClear={() => setSelectedTags([])} />
            </div>

            {loading && <p className="label mt-12 animate-pulse">Loading…</p>}
            {error && <p className="mt-12 text-sm text-red-400">{error}</p>}
            {!loading && !error && filtered.length === 0 && <p className="mt-12 text-dim">Nothing matches.</p>}

            {groups.length > 0 && (
                <div className="mt-10 grid gap-8 md:grid-cols-12 md:gap-10">
                    {/* Category index: chips on mobile, sticky rail from md up */}
                    <nav aria-label="Categories" className="md:col-span-3">
                        <ul className="-mx-1 flex gap-1.5 overflow-x-auto pb-2 md:sticky md:top-24 md:mx-0 md:flex-col md:gap-0 md:overflow-visible md:border-t md:border-line md:pb-0">
                            {groups.map((g) => (
                                <li key={g.id} className="shrink-0 md:border-b md:border-line">
                                    <button
                                        type="button"
                                        onClick={() => jump(g.id, g.name)}
                                        className={cn(
                                            'flex w-full items-baseline justify-between gap-4 whitespace-nowrap border border-line px-3 py-1.5 text-left text-sm transition-colors md:border-0 md:px-0 md:py-3',
                                            activeCat === g.name ? 'text-signal' : 'text-dim hover:text-fg'
                                        )}
                                    >
                                        <span>{g.name}</span>
                                        <span className="font-mono text-xs text-faint">{g.rows.length}</span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="min-w-0 space-y-12 md:col-span-9">
                        {groups.map((g) => (
                            <section key={g.id} id={g.id} className="scroll-mt-24">
                                <h2 className="label border-b border-line pb-3">
                                    {g.name} <span className="ml-2 text-faint">{g.rows.length}</span>
                                </h2>
                                <ul>
                                    {g.rows.map((r) => (
                                        <li key={r.id} className="border-b border-line">
                                            <a
                                                href={r.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="sweep group grid gap-x-6 gap-y-1 py-4 pl-1 pr-2 sm:grid-cols-[11rem_minmax(0,1fr)_auto]"
                                            >
                                                <span className="font-display text-lg font-bold leading-tight text-fg group-hover:text-signal">
                                                    {r.title} <span aria-hidden>↗</span>
                                                </span>
                                                <span className="min-w-0">
                                                    {r.description && (
                                                        <span className="block text-sm leading-relaxed text-dim">{r.description}</span>
                                                    )}
                                                    {r.tags && r.tags.length > 0 && (
                                                        <span className="mt-1.5 block font-mono text-xs text-faint">
                                                            {r.tags.join(' · ')}
                                                        </span>
                                                    )}
                                                </span>
                                                <span className="font-mono text-xs text-faint sm:text-right">
                                                    {KIND_LABELS[r.kind] ?? r.kind}
                                                    <span className="block">{hostname(r.url)}</span>
                                                </span>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
