import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getSupabase } from '../lib/supabase';
import PageHeader from '../components/ui/PageHeader';
import { cn } from '../lib/utils';
import { useDocumentMeta, SEO_CONFIG } from '../hooks/useDocumentMeta';

interface BlogPost {
    id: string;
    title: string;
    slug: string;
    summary: string | null;
    content_md: string | null;
    cover_url: string | null;
    tags: string[];
    status: 'draft' | 'published';
    created_at: string;
    updated_at: string;
    published_at: string | null;
    og_image_url: string | null;
}

export default function FunZone() {
    useDocumentMeta(SEO_CONFIG.blog);
    const navigate = useNavigate();
    const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [tagQuery, setTagQuery] = useState('');
    const [showAllTags, setShowAllTags] = useState(false);

    const blogTags = Array.from(new Set(blogPosts.flatMap((p) => p.tags || []))).sort();

    const filteredBlogPosts =
        selectedTags.length === 0
            ? blogPosts
            : blogPosts.filter((p) => selectedTags.some((tag) => p.tags?.includes(tag)));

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
                setBlogPosts(data || []);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to load content');
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    const toggleTag = (tag: string) => {
        setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
    };

    const clearFilters = () => setSelectedTags([]);

    // Posts live on their own page for sharing/SEO
    const openBlogPost = (post: BlogPost) => navigate(`/blog/${post.slug}`);

    const normalizedTagQuery = tagQuery.trim().toLowerCase();
    const filteredTags =
        normalizedTagQuery.length > 0
            ? blogTags.filter((tag) => tag.toLowerCase().includes(normalizedTagQuery))
            : blogTags;
    const orderedTags = [
        ...filteredTags.filter((tag) => selectedTags.includes(tag)),
        ...filteredTags.filter((tag) => !selectedTags.includes(tag)),
    ];
    const visibleTags = showAllTags ? orderedTags : orderedTags.slice(0, 12);
    const hiddenTagCount = Math.max(0, orderedTags.length - visibleTags.length);

    return (
        <div className="space-y-10 pb-8">
            <PageHeader index="B" label="Blog" title="Notes & write-ups">
                Problems I hit while building and running things, and how I fixed them.
            </PageHeader>

            {blogTags.length > 0 && (
                <div className="flex flex-col gap-6 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
                    <p className="label">
                        {filteredBlogPosts.length} {filteredBlogPosts.length === 1 ? 'post' : 'posts'}
                    </p>
                    <input
                        type="search"
                        value={tagQuery}
                        onChange={(e) => setTagQuery(e.target.value)}
                        placeholder="Search tags"
                        aria-label="Search tags"
                        className="w-full border-b border-line bg-transparent py-2 font-mono text-xs text-fg placeholder-faint focus:border-signal focus:outline-none sm:w-56"
                    />
                </div>
            )}

            {blogTags.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                    {visibleTags.length === 0 ? (
                        <span className="font-mono text-xs text-faint">No tags match.</span>
                    ) : (
                        visibleTags.map((tag) => (
                            <button
                                key={tag}
                                type="button"
                                aria-pressed={selectedTags.includes(tag)}
                                onClick={() => toggleTag(tag)}
                                className={cn(
                                    'border px-2.5 py-1 font-mono text-xs transition-colors',
                                    selectedTags.includes(tag)
                                        ? 'border-signal bg-signal text-canvas'
                                        : 'border-line text-dim hover:border-dim hover:text-fg'
                                )}
                            >
                                {tag}
                            </button>
                        ))
                    )}
                    {hiddenTagCount > 0 && (
                        <button onClick={() => setShowAllTags((v) => !v)} className="label ml-2 hover:text-fg">
                            {showAllTags ? 'Fewer' : `+${hiddenTagCount} more`}
                        </button>
                    )}
                    {selectedTags.length > 0 && (
                        <button onClick={clearFilters} className="label ml-2 text-signal hover:underline">
                            Clear
                        </button>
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
                <section className="space-y-4">
                    {filteredBlogPosts.length === 0 ? (
                        <EmptyState
                            title={selectedTags.length > 0 ? 'No posts match those tags.' : 'No posts yet.'}
                            onClear={selectedTags.length > 0 ? clearFilters : undefined}
                        />
                    ) : (
                        <ol className="border-t border-line">
                            {filteredBlogPosts.map((post) => (
                                <BlogRow key={post.id} post={post} onClick={() => openBlogPost(post)} />
                            ))}
                        </ol>
                    )}
                </section>
            )}
        </div>
    );
}

function EmptyState({ title, onClear }: { title: string; onClear?: () => void }) {
    return (
        <div className="border-y border-line py-16 text-center">
            <p className="text-fg">{title}</p>
            {onClear && (
                <button onClick={onClear} className="link mt-3 text-sm text-dim">
                    Clear filters
                </button>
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
    return (
        <li data-reveal className="border-b border-line">
            <a
                href={`/blog/${post.slug}`}
                onClick={(e) => {
                    e.preventDefault();
                    onClick();
                }}
                className="sweep group grid gap-x-8 gap-y-2 py-7 pl-1 pr-2 sm:grid-cols-[8rem_minmax(0,1fr)_5rem]"
            >
                <span className="font-mono text-xs text-faint sm:pt-2">
                    {new Date(post.published_at || post.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                </span>
                <span>
                    <span className="font-display block text-xl font-bold leading-tight tracking-tight text-fg transition-colors group-hover:text-signal sm:text-2xl">
                        {post.title}
                    </span>
                    {post.summary && <span className="mt-2 block max-w-2xl leading-relaxed text-dim line-clamp-2">{post.summary}</span>}
                    {post.tags && post.tags.length > 0 && (
                        <span className="mt-3 block font-mono text-xs text-faint">{post.tags.slice(0, 4).join(' · ')}</span>
                    )}
                </span>
                <span className="hidden font-mono text-xs text-faint sm:block sm:pt-2 sm:text-right">{getReadingTime(post.content_md)}</span>
            </a>
        </li>
    );
}
