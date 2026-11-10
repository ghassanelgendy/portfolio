import { useEffect, useMemo, useState } from 'react';
import MarkdownContent from '../../components/ui/MarkdownContent';
import { PageHeader, Button, Alert } from '../../components/admin/FormComponents';
import { blogPostsService, type BlogPost } from '../../services/admin';

type Tab = 'pending' | 'scheduled' | 'live' | 'declined';

const TABS: { id: Tab; label: string }[] = [
    { id: 'pending', label: 'To review' },
    { id: 'scheduled', label: 'Scheduled' },
    { id: 'live', label: 'Live' },
    { id: 'declined', label: 'Declined' },
];

function tabOf(post: BlogPost): Tab {
    if (post.review === 'declined') return 'declined';
    if (post.review === 'approved') {
        return post.published_at && new Date(post.published_at) > new Date() ? 'scheduled' : 'live';
    }
    return 'pending';
}

const todoCount = (post: BlogPost) => (post.content_md || '').split('\n').filter((l) => l.includes('TODO')).length;
// Value for <input type="datetime-local"> in the viewer's local time
const toLocalInput = (d: Date) => {
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};
const fmtDate = (d: string | Date | null) =>
    d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '-';

export default function ReviewQueue() {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [busy, setBusy] = useState<string | null>(null);
    const [open, setOpen] = useState<string | null>(null);
    const [tab, setTab] = useState<Tab>('pending');
    const [nextSlot, setNextSlot] = useState<Date | null>(null);
    // Dates the user picked, keyed by post id (datetime-local strings)
    const [dates, setDates] = useState<Record<string, string>>({});
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const load = async () => {
        try {
            const [all, slot] = await Promise.all([blogPostsService.getAll(), blogPostsService.nextSlot()]);
            setPosts(all);
            setNextSlot(slot);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load posts');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load();
    }, []);

    const counts = useMemo(() => {
        const c: Record<Tab, number> = { pending: 0, scheduled: 0, live: 0, declined: 0 };
        posts.forEach((p) => c[tabOf(p)]++);
        return c;
    }, [posts]);

    const visible = useMemo(() => {
        const list = posts.filter((p) => tabOf(p) === tab);
        const key = (p: BlogPost) => new Date(p.published_at || p.created_at).getTime();
        return list.sort((a, b) => (tab === 'scheduled' ? key(a) - key(b) : key(b) - key(a)));
    }, [posts, tab]);

    const run = async (post: BlogPost, action: () => Promise<unknown>, message: string) => {
        setBusy(post.id);
        setError(null);
        try {
            await action();
            setSuccess(message);
            await load();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Action failed');
        } finally {
            setBusy(null);
        }
    };

    return (
        <div>
            <PageHeader
                title="Review posts"
                description="Approve a post to schedule it. It takes the next free slot (one every 2 days) unless you pick a date. Declined posts are never published."
            />

            {error && (
                <div className="mb-6">
                    <Alert type="error" message={error} onClose={() => setError(null)} />
                </div>
            )}
            {success && (
                <div className="mb-6">
                    <Alert type="success" message={success} onClose={() => setSuccess(null)} />
                </div>
            )}

            <div className="mb-6 flex flex-wrap gap-2">
                {TABS.map((t) => (
                    <button
                        key={t.id}
                        type="button"
                        onClick={() => setTab(t.id)}
                        className={`rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                            tab === t.id
                                ? 'border-sky-500/40 bg-sky-500/10 text-sky-300'
                                : 'border-white/10 text-slate-400 hover:text-white'
                        }`}
                    >
                        {t.label} <span className="ml-1 text-slate-500">{counts[t.id]}</span>
                    </button>
                ))}
            </div>

            {loading && <p className="text-slate-400">Loading…</p>}
            {!loading && visible.length === 0 && <p className="text-slate-400">Nothing here.</p>}

            <ul className="space-y-4">
                {visible.map((post) => {
                    const todos = todoCount(post);
                    const isOpen = open === post.id;
                    const isBusy = busy === post.id;
                    return (
                        <li key={post.id} className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                            <div className="flex flex-wrap items-start justify-between gap-4">
                                <div className="min-w-0 flex-1">
                                    <h3 className="text-base font-semibold text-white">{post.title}</h3>
                                    {post.summary && <p className="mt-1 text-sm text-slate-400">{post.summary}</p>}
                                    <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                                        {post.category && <span className="text-slate-300">{post.category}</span>}
                                        <span>Work from {fmtDate(post.source_date ?? post.published_at)}</span>
                                        {tab === 'scheduled' && <span className="text-sky-300">Goes live {fmtDate(post.published_at)}</span>}
                                        {post.tags?.length > 0 && <span>{post.tags.join(' · ')}</span>}
                                        {todos > 0 && (
                                            <span className="rounded bg-amber-500/10 px-1.5 py-0.5 text-amber-300">
                                                {todos} TODO{todos > 1 ? 's' : ''}
                                            </span>
                                        )}
                                    </p>
                                </div>

                                <div className="flex shrink-0 flex-wrap gap-2">
                                    <Button variant="secondary" size="sm" onClick={() => setOpen(isOpen ? null : post.id)}>
                                        {isOpen ? 'Hide' : 'Preview'}
                                    </Button>
                                    {tab === 'pending' && (
                                        <>
                                            <Button
                                                size="sm"
                                                loading={isBusy}
                                                disabled={todos > 0}
                                                title={todos > 0 ? 'Resolve the TODO lines first (Blog Posts > edit)' : undefined}
                                                onClick={() =>
                                                    run(
                                                        post,
                                                        () => blogPostsService.approve(post, dates[post.id] ? new Date(dates[post.id]) : undefined),
                                                        `Approved "${post.title}"`
                                                    )
                                                }
                                            >
                                                Approve{dates[post.id] ? ` · ${fmtDate(new Date(dates[post.id]))}` : nextSlot ? ` · ${fmtDate(nextSlot)}` : ''}
                                            </Button>
                                            <Button
                                                variant="danger"
                                                size="sm"
                                                loading={isBusy}
                                                onClick={() => run(post, () => blogPostsService.decline(post.id), `Declined "${post.title}"`)}
                                            >
                                                Decline
                                            </Button>
                                        </>
                                    )}
                                    {(tab === 'scheduled' || tab === 'declined') && (
                                        <Button
                                            variant="secondary"
                                            size="sm"
                                            loading={isBusy}
                                            onClick={() =>
                                                run(post, () => blogPostsService.reopen(post), `Moved "${post.title}" back to review`)
                                            }
                                        >
                                            {tab === 'scheduled' ? 'Unschedule' : 'Reconsider'}
                                        </Button>
                                    )}
                                </div>
                            </div>

                            {(tab === 'pending' || tab === 'scheduled') && (
                                <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                                    <label className="flex items-center gap-2">
                                        <span>{tab === 'pending' ? 'Publish on' : 'Goes live'}</span>
                                        <input
                                            type="datetime-local"
                                            min={toLocalInput(new Date())}
                                            value={
                                                dates[post.id] ??
                                                toLocalInput(
                                                    tab === 'scheduled' && post.published_at ? new Date(post.published_at) : nextSlot ?? new Date()
                                                )
                                            }
                                            onChange={(e) => setDates((prev) => ({ ...prev, [post.id]: e.target.value }))}
                                            className="rounded-lg border border-white/10 bg-transparent px-2 py-1 text-slate-200"
                                        />
                                    </label>
                                    {tab === 'pending' && <span>Leave it as is for the next free slot.</span>}
                                    {tab === 'scheduled' && dates[post.id] && (
                                        <Button
                                            variant="secondary"
                                            size="sm"
                                            loading={isBusy}
                                            onClick={() =>
                                                run(
                                                    post,
                                                    async () => {
                                                        await blogPostsService.reschedule(post.id, new Date(dates[post.id]));
                                                        setDates((prev) => {
                                                            const next = { ...prev };
                                                            delete next[post.id];
                                                            return next;
                                                        });
                                                    },
                                                    `New date saved for "${post.title}"`
                                                )
                                            }
                                        >
                                            Save date
                                        </Button>
                                    )}
                                </div>
                            )}

                            {isOpen && (
                                <div className="mt-5 border-t border-white/10 pt-5 text-sm text-slate-300">
                                    <MarkdownContent content={post.content_md || ''} className="space-y-3" />
                                </div>
                            )}
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
