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
    tags: string[];
    status: 'draft' | 'published';
    created_at: string;
    updated_at: string;
    published_at: string | null;
    og_image_url: string | null;
}

export default function BlogPostPage() {
    const { slug } = useParams<{ slug: string }>();
    const navigate = useNavigate();
    const [post, setPost] = useState<BlogPost | null>(null);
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
    }, [slug]);

    const loadPost = async (postSlug: string) => {
        try {
            setLoading(true);
            setError(null);
            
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

            setPost(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load post');
        } finally {
            setLoading(false);
        }
    };

    const handleCopyLink = () => {
        const url = window.location.href;
        navigator.clipboard.writeText(url);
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
                        ? 'It may have been renamed or unpublished.'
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

    return (
        <article className="pb-8">
            <Link to="/blog" className="label transition-colors hover:text-fg">
                ← Blog
            </Link>

            <header className="mx-auto mt-10 max-w-3xl">
                <p className="font-mono text-xs text-dim">
                    {(post.published_at || post.created_at) && (
                        <time dateTime={post.published_at || post.created_at}>
                            {new Date(post.published_at || post.created_at).toLocaleDateString('en-GB', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric'
                            })}
                        </time>
                    )}
                    {post.tags && post.tags.length > 0 && <span className="text-faint"> · {post.tags.join(' · ')}</span>}
                </p>

                <h1 className="font-display mt-5 text-4xl font-bold leading-[1.05] tracking-tight text-fg sm:text-5xl">
                    {post.title}
                </h1>

                {post.summary && (
                    <p className="mt-6 text-xl leading-relaxed text-dim">{post.summary}</p>
                )}
            </header>

            {post.cover_url && (
                <div className="mx-auto mt-10 max-w-4xl border border-line">
                    <img
                        src={post.cover_url.trim()}
                        alt=""
                        className="max-h-[440px] w-full object-cover"
                    />
                </div>
            )}

            {post.content_md && (
                <MarkdownContent content={post.content_md} className="blog-content mx-auto mt-12 max-w-3xl" />
            )}

            <footer className="mx-auto mt-16 flex max-w-3xl flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-sm">
                <p className="text-dim">Written by Ghassan Elgendy</p>
                <div className="flex items-center gap-6">
                    <button onClick={handleCopyLink} className="link text-fg">
                        {copied ? 'Link copied' : 'Copy link'}
                    </button>
                    <a href={tweetUrl} target="_blank" rel="noopener noreferrer" className="link text-fg">
                        Share on X
                    </a>
                </div>
            </footer>
        </article>
    );
}
