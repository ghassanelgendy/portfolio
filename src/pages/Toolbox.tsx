import { useEffect, useMemo, useState } from 'react';
import { getSupabase } from '../lib/supabase';
import PageHeader from '../components/ui/PageHeader';
import TagFilter from '../components/ui/TagFilter';
import { Row, RowList } from '../components/ui/Row';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { cn } from '../lib/utils';
import type { Database } from '../types/database.types';
import { STATIC_RESOURCES } from '../data/staticResources';

type ResourceRow = Database['public']['Tables']['resources']['Row'];
type StatusFilter = 'all' | 'in-use' | 'want-to-try';

// Categories show in this order; anything new is added alphabetically, "Other" last.
const CATEGORY_ORDER = [
    'AI & agents',
    'Agent skills',
    'MCP servers',
    'Automation',
    'Cloud & DevOps',
    'Cybersecurity',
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
        description: 'The tools I use for cloud work, automation, networking and my homelab, and why.',
        canonicalPath: '/toolbox',
    });

    const [items, setItems] = useState<ResourceRow[]>(STATIC_RESOURCES);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [query, setQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [activeCat, setActiveCat] = useState<string | null>(null);
    const [showTags, setShowTags] = useState(false);

    useEffect(() => {
        (async () => {
            try {
                const { data, error } = await getSupabase()
                    .from('resources')
                    .select('*')
                    .eq('status', 'published')
                    .order('title', { ascending: true });
                if (error) {
                    // Table not created yet: show static fallback instead of an error
                    if (/schema cache|does not exist|relation/i.test(error.message)) return;
                    throw error;
                }
                const merged = new Map<string, ResourceRow>();
                STATIC_RESOURCES.forEach((r) => merged.set(r.url, r));
                ((data || []) as ResourceRow[]).forEach((r) => merged.set(r.url, r));
                setItems(Array.from(merged.values()));
            } catch (err) {
                if (STATIC_RESOURCES.length === 0) {
                    setError(err instanceof Error ? err.message : 'Failed to load the toolbox');
                }
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    const wantToTryCount = useMemo(
        () => items.filter((r) => (r.tags || []).some((t) => t.toLowerCase() === 'want to try')).length,
        [items]
    );
    const inUseCount = items.length - wantToTryCount;

    const allTags = useMemo(
        () =>
            Array.from(
                new Set(
                    items
                        .flatMap((r) => (r.tags || []).map((t) => t.toLowerCase()))
                        .filter((t) => t !== 'want to try')
                )
            ).sort(),
        [items]
    );

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return items.filter((r) => {
            const isWantToTry = (r.tags || []).some((t) => t.toLowerCase() === 'want to try');
            if (statusFilter === 'in-use' && isWantToTry) return false;
            if (statusFilter === 'want-to-try' && !isWantToTry) return false;

            const matchesQuery =
                !q ||
                r.title.toLowerCase().includes(q) ||
                (r.description || '').toLowerCase().includes(q) ||
                (r.tags || []).some((t) => t.toLowerCase().includes(q));
            const matchesTags =
                selectedTags.length === 0 || (r.tags || []).some((t) => selectedTags.includes(t.toLowerCase()));
            return matchesQuery && matchesTags;
        });
    }, [items, query, selectedTags, statusFilter]);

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
            <PageHeader index="05" label="Toolbox" title="Tools & Stack.">
                What I use for cloud work, automation, networking and my homelab — plus tools on my radar to try.
            </PageHeader>

            <div className="mt-10 space-y-6">
                <div className="flex flex-wrap items-center gap-2 border-b border-line pb-4">
                    <button
                        type="button"
                        onClick={() => setStatusFilter('all')}
                        className={cn(
                            'border px-3 py-1 font-mono text-xs transition-colors',
                            statusFilter === 'all'
                                ? 'border-fg bg-fg text-canvas font-semibold'
                                : 'border-line text-dim hover:border-dim hover:text-fg'
                        )}
                    >
                        All ({items.length})
                    </button>
                    <button
                        type="button"
                        onClick={() => setStatusFilter('in-use')}
                        className={cn(
                            'border px-3 py-1 font-mono text-xs transition-colors',
                            statusFilter === 'in-use'
                                ? 'border-fg bg-fg text-canvas font-semibold'
                                : 'border-line text-dim hover:border-dim hover:text-fg'
                        )}
                    >
                        Active stack ({inUseCount})
                    </button>
                    <button
                        type="button"
                        onClick={() => setStatusFilter('want-to-try')}
                        className={cn(
                            'inline-flex items-center gap-1.5 border px-3 py-1 font-mono text-xs transition-colors',
                            statusFilter === 'want-to-try'
                                ? 'border-signal bg-signal text-canvas font-semibold'
                                : 'border-line text-dim hover:border-signal hover:text-signal'
                        )}
                    >
                        <span>Want to try ({wantToTryCount})</span>
                    </button>
                </div>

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
                {allTags.length > 0 && (
                    <button type="button" onClick={() => setShowTags((v) => !v)} className="label hover:text-fg" aria-expanded={showTags}>
                        {showTags ? 'Hide tags' : `Filter by tag${selectedTags.length ? ` (${selectedTags.length})` : ''}`}
                    </button>
                )}
                {showTags && (
                    <TagFilter tags={allTags} selected={selectedTags} onToggle={toggleTag} onClear={() => setSelectedTags([])} />
                )}
            </div>

            {loading && <p className="label mt-12 animate-pulse">Loading…</p>}
            {error && <p className="mt-12 text-sm text-red-400">{error}</p>}
            {!loading && !error && filtered.length === 0 && <p className="mt-12 text-dim">Nothing matches.</p>}

            {groups.length > 0 && (
                <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-8 md:grid-cols-12 md:gap-10">
                    {/* Category index: chips on mobile, sticky rail from md up */}
                    <nav aria-label="Categories" className="min-w-0 md:col-span-3">
                        <ul className="flex flex-wrap gap-1.5 md:sticky md:top-24 md:flex-col md:flex-nowrap md:gap-0 md:border-t md:border-line">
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
                                <h2 className="label mb-1 pb-3">
                                    {g.name} <span className="ml-2 text-faint">{g.rows.length}</span>
                                </h2>
                                <RowList>
                                    {g.rows.map((r) => {
                                        const isWantToTry = (r.tags || []).some((t) => t.toLowerCase() === 'want to try');
                                        const displayTags = (r.tags || []).filter((t) => t.toLowerCase() !== 'want to try');
                                        return (
                                            <Row
                                                key={r.id}
                                                title={
                                                    <span className="inline-flex flex-wrap items-center gap-2">
                                                        <span>{r.title}</span>
                                                        {isWantToTry && (
                                                            <span className="inline-block rounded border border-signal/40 bg-signal/10 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-signal">
                                                                Want to try
                                                            </span>
                                                        )}
                                                        <span aria-hidden>↗</span>
                                                    </span>
                                                }
                                                description={r.description}
                                                meta={displayTags.length > 0 ? displayTags.join(' · ') : undefined}
                                                trail={<>{KIND_LABELS[r.kind] ?? r.kind}<span className="block">{hostname(r.url)}</span></>}
                                                href={r.url}
                                            />
                                        );
                                    })}
                                </RowList>
                            </section>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
