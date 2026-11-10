import { useState, useEffect, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { getSupabase } from '../lib/supabase';
import PageHeader from '../components/ui/PageHeader';
import TagFilter from '../components/ui/TagFilter';
import { cn } from '../lib/utils';
import { useDocumentMeta, SEO_CONFIG } from '../hooks/useDocumentMeta';

interface BlogPost {
    id: string;
    title: string;
    slug: string;
    summary: string | null;
    content_md: string | null;
    cover_url: string | null;
    category: string | null;
    tags: string[];
    status: 'draft' | 'published';
    created_at: string;
    updated_at: string;
    published_at: string | null;
    og_image_url: string | null;
}

const ALL = 'All';

const postDate = (p: BlogPost) => new Date(p.published_at || p.created_at);

const monthLabel = (d: Date) => d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

export default function FunZone() {
    useDocumentMeta(SEO_CONFIG.blog);
    const navigate = useNavigate();
    const [params, setParams] = useSearchParams();
    const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [query, setQuery] = useState(params.get('q') || '');
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [showTags, setShowTags] = useState(false);

    const category = params.get('c') || ALL;

    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);
                const { data, error } = await getSupabase()
                    .from('blog_posts')
                    .select('*')
                    .eq('status', 'published')
                    .order('published_at', { ascending: false });
                if (error) throw error;
                setBlogPosts((data || []) as BlogPost[]);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to load content');
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    const categories = useMemo(() => {
        const counts = new Map<string, number>();
        blogPosts.forEach((p) => {
            const c = (p.category || '').trim();
            if (c) counts.set(c, (counts.get(c) || 0) + 1);
        });
        return Array.from(counts.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    }, [blogPosts]);

    const allTags = useMemo(
        () => Array.from(new Set(blogPosts.flatMap((p) => p.tags || []))).sort((a, b) => a.localeCompare(b)),
        [blogPosts]
    );

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return blogPosts.filter((p) => {
            if (category !== ALL && (p.category || '') !== category) return false;
            if (selectedTags.length > 0 && !selectedTags.some((t) => p.tags?.includes(t))) return false;
            if (!q) return true;
            return (
                p.title.toLowerCase().includes(q) ||
                (p.summary || '').toLowerCase().includes(q) ||
                (p.category || '').toLowerCase().includes(q) ||
                (p.tags || []).some((t) => t.toLowerCase().includes(q))
            );
        });
    }, [blogPosts, category, selectedTags, query]);

    // Newest first. The unfiltered "All" view is grouped by month so a long list stays scannable.
    const grouped = category === ALL && !query.trim() && selectedTags.length === 0;
    const sections = useMemo(() => {
        const sorted = [...filtered].sort((a, b) => postDate(b).getTime() - postDate(a).getTime());
        if (!grouped) return [{ label: '', posts: sorted }];
        const map = new Map<string, BlogPost[]>();
        sorted.forEach((p) => {
            const key = monthLabel(postDate(p));
            map.set(key, [...(map.get(key) || []), p]);
        });
        return Array.from(map.entries()).map(([label, posts]) => ({ label, posts }));
    }, [filtered, grouped]);

    const setCategory = (c: string) => {
        const next = new URLSearchParams(params);
        if (c === ALL) next.delete('c');
        else next.set('c', c);
        setParams(next, { replace: true });
    };

    const toggleTag = (tag: string) =>
        setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));

    const clearFilters = () => {
        setQuery('');
        setSelectedTags([]);
        setCategory(ALL);
    };

    const hasFilters = category !== ALL || selectedTags.length > 0 || query.trim().length > 0;

    return (
        <div className="space-y-8 pb-8">
            <PageHeader index="B" label="Blog" title="Notes & write-ups">
                Problems I hit while building and running things, and how I fixed them.
            </PageHeader>

            {blogPosts.length > 0 && (
                <div className="space-y-5">
                    <input
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search posts"
                        aria-label="Search posts"
                        className="w-full border-b border-line bg-transparent py-2.5 font-mono text-sm text-fg placeholder-faint focus:border-signal focus:outline-none"
                    />

                    {categories.length > 0 && (
                        <div role="tablist" aria-label="Categories" className="flex flex-wrap gap-1.5">
                            {[[ALL, blogPosts.length] as [string, number], ...categories].map(([name, count]) => (
                                <button
                                    key={name}
                                    role="tab"
                                    aria-selected={category === name}
                                    onClick={() => setCategory(name)}
                                    className={cn(
                                        'border px-3 py-1.5 text-sm transition-colors',
                                        category === name
                                            ? 'border-signal bg-signal text-canvas'
                                            : 'border-line text-dim hover:border-dim hover:text-fg'
                                    )}
                                >
                                    {name} <span className={cn('ml-1 font-mono text-xs', category === name ? 'text-canvas/70' : 'text-faint')}>{count}</span>
                                </button>
                            ))}
                        </div>
                    )}

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                        <p className="label">
                            {filtered.length} {filtered.length === 1 ? 'post' : 'posts'}
                        </p>
                        {allTags.length > 0 && (
                            <button type="button" onClick={() => setShowTags((v) => !v)} className="label hover:text-fg" aria-expanded={showTags}>
                                {showTags ? 'Hide tags' : `Filter by tag${selectedTags.length ? ` (${selectedTags.length})` : ''}`}
                            </button>
                        )}
                        {hasFilters && (
                            <button type="button" onClick={clearFilters} className="label text-signal hover:underline">
                                Clear all
                            </button>
                        )}
                    </div>

                    {showTags && (
                        <TagFilter tags={allTags} selected={selectedTags} onToggle={toggleTag} onClear={() => setSelectedTags([])} />
                    )}
                </div>
            )}

            {error && <p className="border border-red-500/40 p-4 text-sm text-red-300">{error}</p>}

            {loading && (
                <div aria-hidden className="border-t border-line">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="h-28 animate-pulse border-b border-line" />
                    ))}
                </div>
            )}

            {!loading && (
                <section className="space-y-8">
                    {filtered.length === 0 ? (
                        <div className="border-y border-line py-16 text-center">
                            <p className="text-fg">{hasFilters ? 'No posts match.' : 'No posts yet.'}</p>
                            {hasFilters && (
                                <button onClick={clearFilters} className="link mt-3 text-sm text-dim">
                                    Clear filters
                                </button>
                            )}
                        </div>
                    ) : (
                        sections.map((section) => (
                            <div key={section.label || 'list'}>
                                {section.label && (
                                    <h2 className="label border-b border-line pb-3">
                                        {section.label} <span className="ml-2 text-faint">{section.posts.length}</span>
                                    </h2>
                                )}
                                <ol className={cn(!section.label && 'border-t border-line')}>
                                    {section.posts.map((post) => (
                                        <BlogRow key={post.id} post={post} onClick={() => navigate(`/blog/${post.slug}`)} />
                                    ))}
                                </ol>
                            </div>
                        ))
                    )}
                </section>
            )}
        </div>
    );
}

// Estimate reading time from content
function getReadingTime(content: string | null): string {
    if (!content) return '1 min';
    const wordsPerMinute = 200;
    const words = content.trim().split(/\s+/).length;
    return `${Math.ceil(words / wordsPerMinute)} min`;
}

function BlogRow({ post, onClick }: { post: BlogPost; onClick: () => void }) {
    const meta = [post.category, ...(post.tags || []).slice(0, 3)].filter(Boolean).join(' · ');
    return (
        <li data-reveal className="border-b border-line">
            <a
                href={`/blog/${post.slug}`}
                onClick={(e) => {
                    e.preventDefault();
                    onClick();
                }}
                className="sweep group grid gap-x-8 gap-y-2 py-6 pl-1 pr-2 sm:grid-cols-[8rem_minmax(0,1fr)_5rem]"
            >
                <span className="font-mono text-xs text-faint sm:pt-2">
                    {postDate(post).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                </span>
                <span>
                    <span className="font-display block text-xl font-bold leading-tight tracking-tight text-fg transition-colors group-hover:text-signal sm:text-2xl">
                        {post.title}
                    </span>
                    {post.summary && <span className="mt-2 block max-w-2xl leading-relaxed text-dim line-clamp-2">{post.summary}</span>}
                    {meta && <span className="mt-3 block font-mono text-xs text-faint">{meta}</span>}
                </span>
                <span className="hidden font-mono text-xs text-faint sm:block sm:pt-2 sm:text-right">{getReadingTime(post.content_md)}</span>
            </a>
        </li>
    );
}
