import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getSupabase } from '../lib/supabase';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import MarkdownContent from '../components/ui/MarkdownContent';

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

type RelatedPost = Pick<BlogPost, 'id' | 'title' | 'slug' | 'summary' | 'category' | 'published_at' | 'created_at' | 'content_md'>;

const postDate = (p: { published_at: string | null; created_at: string }) => new Date(p.published_at || p.created_at);

function readingMinutes(content: string | null): number {
    if (!content) return 1;
    return Math.max(1, Math.ceil(content.trim().split(/\s+/).length / 200));
}

// Thin bar at the top of the page showing how far through the article you are.
function ReadingProgress() {
    const [pct, setPct] = useState(0);
    useEffect(() => {
        const onScroll = () => {
            const doc = document.documentElement;
            const max = doc.scrollHeight - doc.clientHeight;
            setPct(max > 0 ? Math.min(100, Math.max(0, (doc.scrollTop / max) * 100)) : 0);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);
    return (
        <div aria-hidden className="fixed left-0 top-0 z-50 h-[3px] w-full bg-transparent">
            <div className="h-full bg-signal transition-[width] duration-100" style={{ width: `${pct}%` }} />
        </div>
    );
}

export default function BlogPostPage() {
    const { slug } = useParams<{ slug: string }>();
    const navigate = useNavigate();
    const [post, setPost] = useState<BlogPost | null>(null);
    const [related, setRelated] = useState<RelatedPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);

    // Dynamic SEO - will be updated once post loads
    useDocumentMeta({
        title: post?.title || 'Blog Post',
        description: post?.summary || 'Read this blog post on Ghassan Elgendy\'s portfolio.',
        ogType: 'article',
        ogImage: post?.og_image_url?.trim() || post?.cover_url?.trim() || undefined,
        canonicalPath: `/blog/${slug}`,
    });

    useEffect(() => {
        if (!slug) {
            setError('No post specified');
            setLoading(false);
            return;
        }
        loadPost(slug);
        // eslint-disable-next-line react-hooks/exhaustive-deps -- reload only when the slug changes
    }, [slug]);

    const loadPost = async (postSlug: string) => {
        try {
            setLoading(true);
            setError(null);
            setRelated([]);

            const { data, error: fetchError } = await getSupabase()
                .from('blog_posts')
                .select('*')
                .eq('slug', postSlug)
                .eq('status', 'published')
                .single();

            if (fetchError) {
                if (fetchError.code === 'PGRST116') {
                    setError('Post not found');
                } else {
                    throw fetchError;
                }
                return;
            }

            const loaded = data as BlogPost;
            setPost(loaded);
            loadRelated(loaded);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load post');
        } finally {
            setLoading(false);
        }
    };

    // "More to read": same category first, then the latest posts.
    const loadRelated = async (current: BlogPost) => {
        try {
            const { data } = await getSupabase()
                .from('blog_posts')
                .select('id,title,slug,summary,category,published_at,created_at,content_md')
                .eq('status', 'published')
                .neq('id', current.id)
                .order('published_at', { ascending: false })
                .limit(12);
            const rows = (data || []) as RelatedPost[];
            const same = rows.filter((r) => current.category && r.category === current.category);
            const rest = rows.filter((r) => !same.includes(r));
            setRelated([...same, ...rest].slice(0, 3));
        } catch {
            // Related posts are a nicety; the article still renders without them.
        }
    };

    const handleCopyLink = () => {
        navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    // Loading state
    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <p className="label animate-pulse">Loading post…</p>
            </div>
        );
    }

    // Error state
    if (error || !post) {
        return (
            <div className="min-h-[60vh] max-w-xl py-10">
                <p className="label">
                    <span className="text-signal">{error === 'Post not found' ? '404' : 'Error'}</span> / Blog
                </p>
                <h1 className="font-display mt-5 text-4xl font-bold tracking-tight text-fg">
                    {error === 'Post not found' ? 'That post doesn’t exist.' : 'Something went wrong.'}
                </h1>
                <p className="mt-4 text-dim">
                    {error === 'Post not found'
                        ? 'It may have been renamed, or it isn’t published yet.'
                        : error || 'An unexpected error occurred while loading the post.'}
                </p>
                <div className="mt-8 flex gap-6 text-sm">
                    <Link to="/blog" className="link text-fg">All posts</Link>
                    <button onClick={() => navigate(-1)} className="link text-dim">Go back</button>
                </div>
            </div>
        );
    }

    const tweetUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(post.title)}`;
    const date = postDate(post);
    const minutes = readingMinutes(post.content_md);

    return (
        <article className="pb-8">
            <ReadingProgress />

            <Link to="/blog" className="label transition-colors hover:text-fg">
                ← All posts
            </Link>

            <header className="mx-auto mt-10 max-w-[42rem]">
                {post.category && (
                    <Link
                        to={`/blog?c=${encodeURIComponent(post.category)}`}
                        className="font-mono text-xs uppercase tracking-[0.14em] text-signal hover:underline"
                    >
                        {post.category}
                    </Link>
                )}

                <h1 className="font-display mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight text-fg sm:text-[3.25rem]">
                    {post.title}
                </h1>

                {post.summary && (
                    <p className="mt-5 font-serif text-xl leading-snug text-dim sm:text-2xl">{post.summary}</p>
                )}

                <div className="mt-8 flex items-center gap-4 border-y border-line py-4">
                    <img
                        src="/android-chrome-192x192.png"
                        alt=""
                        width={44}
                        height={44}
                        className="h-11 w-11 shrink-0 object-contain"
                    />
                    <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-fg">Ghassan Elgendy</p>
                        <p className="font-mono text-xs text-dim">
                            <time dateTime={date.toISOString()}>
                                {date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                            </time>
                            <span className="text-faint"> · </span>
                            {minutes} min read
                        </p>
                    </div>
                    <button onClick={handleCopyLink} className="link shrink-0 text-sm text-fg">
                        {copied ? 'Link copied' : 'Share'}
                    </button>
                </div>
            </header>

            {post.cover_url && (
                <div className="mx-auto mt-10 max-w-4xl border border-line">
                    <img src={post.cover_url.trim()} alt="" className="max-h-[440px] w-full object-cover" />
                </div>
            )}

            {post.content_md && (
                <MarkdownContent content={post.content_md} variant="post" className="blog-content mx-auto mt-12 max-w-[42rem]" />
            )}

            <footer className="mx-auto mt-16 max-w-[42rem]">
                {post.tags && post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {post.tags.map((tag) => (
                            <Link
                                key={tag}
                                to={`/blog?q=${encodeURIComponent(tag)}`}
                                className="border border-line px-3 py-1 font-mono text-xs text-dim transition-colors hover:border-signal hover:text-fg"
                            >
                                {tag}
                            </Link>
                        ))}
                    </div>
                )}

                <div className="mt-10 border border-line p-6 sm:p-8">
                    <p className="font-display text-2xl font-bold tracking-tight text-fg">Thanks for reading.</p>
                    <p className="mt-3 font-serif text-lg leading-relaxed text-dim">
                        If this helped, or you spotted something I got wrong, I&apos;d like to hear about it.
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
                        <Link to="/contact" className="link text-fg">
                            Say hi →
                        </Link>
                        <button onClick={handleCopyLink} className="link text-fg">
                            {copied ? 'Link copied' : 'Copy link'}
                        </button>
                        <a href={tweetUrl} target="_blank" rel="noopener noreferrer" className="link text-fg">
                            Share on X
                        </a>
                    </div>
                </div>

                {related.length > 0 && (
                    <section className="mt-16">
                        <h2 className="label border-b border-line pb-3">
                            {related[0]?.category && related[0].category === post.category ? `More in ${post.category}` : 'More to read'}
                        </h2>
                        <ul>
                            {related.map((r) => (
                                <li key={r.id} className="border-b border-line">
                                    <Link to={`/blog/${r.slug}`} className="sweep group block py-5 pr-2">
                                        <span className="font-display block text-xl font-bold leading-tight tracking-tight text-fg transition-colors group-hover:text-signal">
                                            {r.title}
                                        </span>
                                        {r.summary && (
                                            <span className="mt-1.5 block leading-relaxed text-dim line-clamp-2">{r.summary}</span>
                                        )}
                                        <span className="mt-2 block font-mono text-xs text-faint">
                                            {postDate(r).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                                            {' · '}
                                            {readingMinutes(r.content_md)} min read
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}
            </footer>
        </article>
    );
}
