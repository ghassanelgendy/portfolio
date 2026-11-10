import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { getSupabase } from '../lib/supabase';
import Modal from '../components/ui/Modal';
import PageHeader from '../components/ui/PageHeader';
import { cn } from '../lib/utils';
import { useDocumentMeta, SEO_CONFIG } from '../hooks/useDocumentMeta';
import { probeImage, probeImages, reservedImageStyle, type ImageSize } from '../lib/imageProbe';
import type { Database } from '../types/database.types';

type HobbiesRow = Database['public']['Tables']['hobbies']['Row'];

// Types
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

interface Hobby {
    id: string;
    title: string;
    slug: string;
    description: string | null;
    media_urls: string[];
    // Filled in when the dialog opens: real dimensions of the images that loaded
    media_sizes?: Record<string, ImageSize>;
    tags: string[];
    status: 'draft' | 'published';
    created_at: string;
    updated_at: string;
}

type TabType = 'blog' | 'hobbies' | 'all';

// Placeholder image for hobbies
const PLACEHOLDER_MEDIA = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><rect fill="%23181815" width="400" height="400"/></svg>';

export default function FunZone() {
    useDocumentMeta(SEO_CONFIG.blog);
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<TabType>('blog');
    const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
    const [hobbies, setHobbies] = useState<Hobby[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    
    // Blog state
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [tagQuery, setTagQuery] = useState("");
    const [showAllTags, setShowAllTags] = useState(false);
    
    // Hobby state
    const [hobbyModal, setHobbyModal] = useState<{ hobby: Hobby; closing: boolean } | null>(null);
    const [currentMediaIndex, setCurrentMediaIndex] = useState(0);

    // Get all unique tags
    const blogTags = Array.from(new Set(blogPosts.flatMap((p) => p.tags || []))).sort();
    const hobbyTags = Array.from(new Set(hobbies.flatMap((h) => h.tags || []))).sort();
    const allTags = Array.from(new Set([...blogTags, ...hobbyTags])).sort();

    // Filter by selected tags
    const filteredBlogPosts = selectedTags.length === 0
        ? blogPosts
        : blogPosts.filter((p) => selectedTags.some((tag) => p.tags?.includes(tag)));
    
    const filteredHobbies = selectedTags.length === 0
        ? hobbies
        : hobbies.filter((h) => selectedTags.some((tag) => h.tags?.includes(tag)));

    const activeHobby = hobbyModal?.hobby ?? null;
    const isHobbyClosing = hobbyModal?.closing ?? false;

    useEffect(() => {
        loadData();
    }, []);

    useEffect(() => {
        setShowAllTags(false);
        setTagQuery("");
    }, [activeTab]);

    const loadData = async () => {
        try {
            setLoading(true);
            
            const [blogResult, hobbiesResult] = await Promise.all([
                getSupabase()
                    .from('blog_posts')
                    .select('*')
                    .eq('status', 'published')
                    .order('published_at', { ascending: false }),
                getSupabase()
                    .from('hobbies')
                    .select('*')
                    .eq('status', 'published')
                    .order('created_at', { ascending: false })
            ]);

            if (blogResult.error) throw blogResult.error;
            if (hobbiesResult.error) throw hobbiesResult.error;

            setBlogPosts(blogResult.data || []);
            const parsedHobbies = ((hobbiesResult.data || []) as HobbiesRow[]).map((h) => ({
                ...h,
                media_urls: Array.isArray(h.media_urls) ? (h.media_urls as string[]) : []
            }));
            setHobbies(parsedHobbies);
            // Warm the image checks so the hobby dialog opens instantly
            parsedHobbies.forEach((h) => h.media_urls.forEach((url) => !/\.(mp4|webm|mov)$/i.test(url) && probeImage(url)));
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load content');
        } finally {
            setLoading(false);
        }
    };

    const toggleTag = (tag: string) => {
        setSelectedTags((prev) =>
            prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
        );
    };

    const clearFilters = () => setSelectedTags([]);

    // Posts live on their own page for sharing/SEO
    const openBlogPost = (post: BlogPost) => navigate(`/blog/${post.slug}`);

    const openHobby = async (hobby: Hobby) => {
        // Missing or broken images count as absent; videos are kept as-is
        const isVideo = (url: string) => /\.(mp4|webm|mov)$/i.test(url);
        const images = hobby.media_urls.filter((url) => !isVideo(url));
        const sizes = await probeImages(images);
        const media_sizes: Record<string, ImageSize> = {};
        images.forEach((url, i) => {
            const size = sizes[i];
            if (size) media_sizes[url] = size;
        });
        const media_urls = hobby.media_urls.filter((url) => isVideo(url) || media_sizes[url]);
        setHobbyModal({ hobby: { ...hobby, media_urls, media_sizes }, closing: false });
        setCurrentMediaIndex(0);
    };

    const closeHobby = useCallback(() => {
        setHobbyModal((prev) => (prev ? { ...prev, closing: true } : prev));
    }, []);

    const handleHobbyClosed = useCallback(() => {
        setHobbyModal(null);
        setCurrentMediaIndex(0);
    }, []);

    const nextMedia = useCallback(() => {
        if (!activeHobby) return;
        setCurrentMediaIndex((prev) =>
            prev === activeHobby.media_urls.length - 1 ? 0 : prev + 1
        );
    }, [activeHobby]);

    const prevMedia = useCallback(() => {
        if (!activeHobby) return;
        setCurrentMediaIndex((prev) =>
            prev === 0 ? activeHobby.media_urls.length - 1 : prev - 1
        );
    }, [activeHobby]);

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (activeHobby) {
                if (e.key === 'Escape') closeHobby();
                if (e.key === 'ArrowRight') nextMedia();
                if (e.key === 'ArrowLeft') prevMedia();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [activeHobby, closeHobby, nextMedia, prevMedia]);

    // Get current tags based on active tab
    const currentTags = activeTab === 'blog' ? blogTags : activeTab === 'hobbies' ? hobbyTags : allTags;
    const normalizedTagQuery = tagQuery.trim().toLowerCase();
    const filteredTags = normalizedTagQuery.length > 0
        ? currentTags.filter((tag) => tag.toLowerCase().includes(normalizedTagQuery))
        : currentTags;
    const orderedTags = [
        ...filteredTags.filter((tag) => selectedTags.includes(tag)),
        ...filteredTags.filter((tag) => !selectedTags.includes(tag)),
    ];
    const visibleTags = showAllTags ? orderedTags : orderedTags.slice(0, 12);
    const hiddenTagCount = Math.max(0, orderedTags.length - visibleTags.length);

    return (
        <div className="space-y-10 pb-8">
            <PageHeader index="B" label="Blog" title="Notes & side interests">
                Write-ups from things I&apos;ve built or broken, plus what I do away from the terminal.
            </PageHeader>

            <div className="flex flex-col gap-6 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
                <div role="tablist" className="flex gap-6">
                    {(['blog', 'hobbies', 'all'] as const).map((tab) => (
                        <button
                            key={tab}
                            role="tab"
                            aria-selected={activeTab === tab}
                            onClick={() => setActiveTab(tab)}
                            className={cn(
                                'font-display text-xl font-bold tracking-tight transition-colors sm:text-2xl',
                                activeTab === tab ? 'text-fg underline decoration-signal decoration-2 underline-offset-8' : 'text-faint hover:text-dim'
                            )}
                        >
                            {tab === 'blog' ? 'Posts' : tab === 'hobbies' ? 'Hobbies' : 'All'}
                        </button>
                    ))}
                </div>
                {currentTags.length > 0 && (
                    <input
                        type="search"
                        value={tagQuery}
                        onChange={(e) => setTagQuery(e.target.value)}
                        placeholder="Search tags"
                        aria-label="Search tags"
                        className="w-full border-b border-line bg-transparent py-2 font-mono text-xs text-fg placeholder-faint focus:border-signal focus:outline-none sm:w-56"
                    />
                )}
            </div>

            {currentTags.length > 0 && (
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

            {!loading && (activeTab === 'blog' || activeTab === 'all') && (
                <section className="space-y-4">
                    {activeTab === 'all' && filteredBlogPosts.length > 0 && <h2 className="label">Posts</h2>}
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

            {!loading && (activeTab === 'hobbies' || activeTab === 'all') && (
                <section className="space-y-4">
                    {activeTab === 'all' && filteredHobbies.length > 0 && <h2 className="label pt-6">Hobbies</h2>}
                    {filteredHobbies.length === 0 ? (
                        activeTab === 'hobbies' && (
                            <EmptyState
                                title={selectedTags.length > 0 ? 'No hobbies match those tags.' : 'No hobbies yet.'}
                                onClear={selectedTags.length > 0 ? clearFilters : undefined}
                            />
                        )
                    ) : (
                        <ul className="grid grid-cols-2 border-l border-t border-line lg:grid-cols-4">
                            {filteredHobbies.map((hobby) => (
                                <HobbyCard key={hobby.id} hobby={hobby} onClick={() => openHobby(hobby)} />
                            ))}
                        </ul>
                    )}
                </section>
            )}

            {activeHobby && (
                <HobbyModal
                    hobby={activeHobby}
                    currentIndex={currentMediaIndex}
                    onClose={closeHobby}
                    onClosed={handleHobbyClosed}
                    isClosing={isHobbyClosing}
                    onNext={nextMedia}
                    onPrev={prevMedia}
                    onSelectIndex={setCurrentMediaIndex}
                />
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

function HobbyCard({ hobby, onClick }: { hobby: Hobby; onClick: () => void }) {
    const previewUrl = hobby.media_urls?.[0] || PLACEHOLDER_MEDIA;
    const isVideo = previewUrl.match(/\.(mp4|webm|mov)$/i);

    return (
        <li data-reveal className="border-b border-r border-line">
            <button type="button" onClick={onClick} className="group block w-full text-left">
                <div className="relative aspect-square overflow-hidden bg-raised">
                    {isVideo ? (
                        <video
                            src={previewUrl}
                            className="h-full w-full object-cover"
                            muted
                            playsInline
                            onMouseEnter={(e) => e.currentTarget.play()}
                            onMouseLeave={(e) => { e.currentTarget.pause(); e.currentTarget.currentTime = 0; }}
                        />
                    ) : (
                        <img
                            src={previewUrl}
                            alt={hobby.title}
                            className="h-full w-full object-cover grayscale-[30%] transition duration-300 group-hover:grayscale-0"
                            loading="lazy"
                            onError={(e) => { e.currentTarget.src = PLACEHOLDER_MEDIA; }}
                        />
                    )}
                    {hobby.media_urls.length > 1 && (
                        <span className="absolute right-0 top-0 bg-canvas px-2 py-1 font-mono text-[10px] text-dim">
                            1/{hobby.media_urls.length}
                        </span>
                    )}
                </div>
                <div className="p-4">
                    <h3 className="font-medium text-fg line-clamp-1 group-hover:text-signal">{hobby.title}</h3>
                    {hobby.tags && hobby.tags.length > 0 && (
                        <p className="mt-1 font-mono text-xs text-faint line-clamp-1">{hobby.tags.slice(0, 3).join(' · ')}</p>
                    )}
                </div>
            </button>
        </li>
    );
}

function HobbyModal({
    hobby,
    currentIndex,
    onClose,
    onClosed,
    isClosing,
    onNext,
    onPrev,
    onSelectIndex,
}: {
    hobby: Hobby;
    currentIndex: number;
    onClose: () => void;
    onClosed: () => void;
    isClosing: boolean;
    onNext: () => void;
    onPrev: () => void;
    onSelectIndex: (index: number) => void;
}) {
    const currentMedia = hobby.media_urls?.[currentIndex];
    const isVideo = currentMedia?.match(/\.(mp4|webm|mov)$/i);
    const hasMultiple = hobby.media_urls && hobby.media_urls.length > 1;

    return (
        <Modal onClose={onClose} onClosed={onClosed} isClosing={isClosing} labelledBy="hobby-modal-title" className="max-w-4xl">
            {hobby.media_urls && hobby.media_urls.length > 0 && (
                <figure className="border-b border-line bg-black">
                    <div className="flex items-center justify-center pt-12">
                        {isVideo ? (
                            <video src={currentMedia} className="max-h-[520px] max-w-full" controls autoPlay muted />
                        ) : (
                            <img
                                src={currentMedia}
                                style={reservedImageStyle(currentMedia ? hobby.media_sizes?.[currentMedia] : null)}
                                alt={hobby.title}
                                className="max-h-[520px] max-w-full object-contain"
                            />
                        )}
                    </div>
                    {hasMultiple && (
                        <figcaption className="flex items-center justify-between border-t border-line px-4 py-2 font-mono text-xs text-dim">
                            <button onClick={onPrev} className="px-2 py-1 hover:text-signal">← Prev</button>
                            <span className="flex gap-1.5">
                                {hobby.media_urls.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => onSelectIndex(index)}
                                        aria-label={`Item ${index + 1}`}
                                        className={cn('h-1.5 w-4', index === currentIndex ? 'bg-signal' : 'bg-line hover:bg-dim')}
                                    />
                                ))}
                            </span>
                            <button onClick={onNext} className="px-2 py-1 hover:text-signal">Next →</button>
                        </figcaption>
                    )}
                </figure>
            )}
            <div className={cn('p-6 sm:p-8', !(hobby.media_urls && hobby.media_urls.length > 0) && 'pt-14')}>
                <h2 id="hobby-modal-title" className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                    {hobby.title}
                </h2>
                {hobby.tags && hobby.tags.length > 0 && (
                    <p className="mt-3 font-mono text-xs text-dim">{hobby.tags.join(' · ')}</p>
                )}
                {hobby.description && <p className="mt-5 max-w-2xl leading-relaxed text-dim">{hobby.description}</p>}
            </div>
        </Modal>
    );
}
