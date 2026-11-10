import { useState, useEffect, useCallback } from 'react';
import { getSupabase } from '../lib/supabase';
import MarkdownContent from '../components/ui/MarkdownContent';
import Modal from '../components/ui/Modal';
import PageHeader from '../components/ui/PageHeader';
import TagFilter from '../components/ui/TagFilter';
import { Row, RowList } from '../components/ui/Row';
import { cn } from '../lib/utils';
import { useDocumentMeta, SEO_CONFIG } from '../hooks/useDocumentMeta';
import { probeImage, probeImages, reservedImageStyle, type ImageSize } from '../lib/imageProbe';
import type { Database } from '../types/database.types';

type ProjectsRow = Database['public']['Tables']['projects']['Row'];

interface ImageItem {
    url: string;
    alt?: string;
    size?: ImageSize;
}

interface Project {
    id: string;
    title: string;
    slug: string;
    summary: string | null;
    description_md: string | null;
    demo_url: string | null;
    code_url: string | null;
    tags: string[];
    images: ImageItem[];
    status: 'draft' | 'published';
    created_at: string;
    updated_at: string;
    published_at: string | null;
}

export default function Projects() {
    useDocumentMeta(SEO_CONFIG.projects);
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [query, setQuery] = useState('');
    const [showTags, setShowTags] = useState(false);
    const [projectModal, setProjectModal] = useState<{ project: Project; closing: boolean } | null>(null);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Get all unique tags from projects
    // Tags are compared case-insensitively so "React" and "react" collapse into one filter
    const allTags = Array.from(
        new Set(projects.flatMap((p) => (p.tags || []).map((t) => t.toLowerCase())))
    ).sort();

    // Filter by search text and selected tags
    const q = query.trim().toLowerCase();
    const filteredProjects = projects.filter((p) => {
        if (selectedTags.length > 0 && !p.tags?.some((tag) => selectedTags.includes(tag.toLowerCase()))) return false;
        if (!q) return true;
        return (
            p.title.toLowerCase().includes(q) ||
            (p.summary || '').toLowerCase().includes(q) ||
            (p.tags || []).some((t) => t.toLowerCase().includes(q))
        );
    });
    const selectedProject = projectModal?.project ?? null;
    const isProjectClosing = projectModal?.closing ?? false;

    useEffect(() => {
        loadProjects();
    }, []);

    const loadProjects = async () => {
        try {
            setLoading(true);
            let { data, error } = await getSupabase()
                .from('projects')
                .select('*')
                .eq('status', 'published')
                .order('sort_order', { ascending: true, nullsFirst: false })
                .order('published_at', { ascending: false });

            if (error) {
                // sort_order column not migrated yet: fall back to newest first
                ({ data, error } = await getSupabase()
                    .from('projects')
                    .select('*')
                    .eq('status', 'published')
                    .order('published_at', { ascending: false }));
            }
            if (error) throw error;

            // Parse images JSON if needed
            const parsedProjects = ((data || []) as ProjectsRow[]).map((p) => ({
                ...p,
                images: Array.isArray(p.images) ? (p.images as unknown as ImageItem[]) : [],
            }));

            setProjects(parsedProjects);
            // Warm the cache so opening a project is instant
            parsedProjects.forEach((p) => p.images.forEach((img) => probeImage(img.url)));
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load projects');
        } finally {
            setLoading(false);
        }
    };

    const toggleTag = (tag: string) => {
        setSelectedTags((prev) =>
            prev.includes(tag)
                ? prev.filter((t) => t !== tag)
                : [...prev, tag]
        );
    };

    const clearFilters = () => {
        setSelectedTags([]);
        setQuery('');
    };

    const openModal = async (project: Project) => {
        // Resolve which images actually load before opening, so the panel opens at its final size
        const sizes = await probeImages(project.images.map((img) => img.url));
        const images = project.images.flatMap((img, i) => {
            const size = sizes[i];
            return size ? [{ ...img, size }] : [];
        });
        setProjectModal({ project: { ...project, images }, closing: false });
        setCurrentImageIndex(0);
    };

    const closeModal = useCallback(() => {
        setProjectModal((prev) => (prev ? { ...prev, closing: true } : prev));
    }, []);

    const handleModalClosed = useCallback(() => {
        setProjectModal(null);
        setCurrentImageIndex(0);
    }, []);

    const nextImage = useCallback(() => {
        if (!selectedProject) return;
        setCurrentImageIndex((prev) =>
            prev === selectedProject.images.length - 1 ? 0 : prev + 1
        );
    }, [selectedProject]);

    const prevImage = useCallback(() => {
        if (!selectedProject) return;
        setCurrentImageIndex((prev) =>
            prev === 0 ? selectedProject.images.length - 1 : prev - 1
        );
    }, [selectedProject]);

    // Keyboard navigation for modal
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (!selectedProject) return;
            if (e.key === 'Escape') closeModal();
            if (e.key === 'ArrowRight') nextImage();
            if (e.key === 'ArrowLeft') prevImage();
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedProject, closeModal, nextImage, prevImage]);

    return (
        <div className="space-y-10 pb-8">
            <PageHeader index="P" label="Projects" title="Things I've built">
                Most of these have source on GitHub. The best ones are at the top.
            </PageHeader>

            {projects.length > 0 && (
                <div className="space-y-4">
                    <input
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search projects"
                        aria-label="Search projects"
                        className="w-full border-b border-line bg-transparent py-2.5 font-mono text-sm text-fg placeholder-faint focus:border-signal focus:outline-none"
                    />
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                        <p className="label">
                            {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
                        </p>
                        {allTags.length > 0 && (
                            <button type="button" onClick={() => setShowTags((v) => !v)} className="label hover:text-fg" aria-expanded={showTags}>
                                {showTags ? 'Hide tags' : `Filter by tag${selectedTags.length ? ` (${selectedTags.length})` : ''}`}
                            </button>
                        )}
                        {(selectedTags.length > 0 || query.trim()) && (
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

            {error && (
                <p className="border border-red-500/40 p-4 text-sm text-red-300">{error}</p>
            )}

            {loading && (
                <div aria-hidden className="border-t border-line">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="h-24 animate-pulse border-b border-line" />
                    ))}
                </div>
            )}

            {!loading && !error && filteredProjects.length === 0 && (
                <div className="border-y border-line py-16 text-center">
                    <p className="text-fg">{selectedTags.length > 0 || q ? 'No projects match.' : 'No projects published yet.'}</p>
                    {(selectedTags.length > 0 || q) && (
                        <button onClick={clearFilters} className="link mt-3 text-sm text-dim">
                            Clear filters
                        </button>
                    )}
                </div>
            )}

            {!loading && !error && filteredProjects.length > 0 && (
                <div>
                    <RowList>
                        {filteredProjects.map((project, i) => (
                            <Row
                                key={project.id}
                                lead={String(i + 1).padStart(2, '0')}
                                leadWidth="sm"
                                title={project.title}
                                description={project.summary}
                                clampDescription
                                meta={(project.tags || []).join(' · ')}
                                trail={[project.demo_url && 'demo', project.code_url && 'code'].filter(Boolean).join(' · ') || null}
                                onClick={() => openModal(project)}
                            />
                        ))}
                    </RowList>
                </div>
            )}

            {selectedProject && (
                <ProjectModal
                    project={selectedProject}
                    currentImageIndex={currentImageIndex}
                    onClose={closeModal}
                    onClosed={handleModalClosed}
                    isClosing={isProjectClosing}
                    onNext={nextImage}
                    onPrev={prevImage}
                    onSelectImage={setCurrentImageIndex}
                />
            )}
        </div>
    );
}

function ProjectModal({
    project,
    currentImageIndex,
    onClose,
    onClosed,
    isClosing,
    onNext,
    onPrev,
    onSelectImage,
}: {
    project: Project;
    currentImageIndex: number;
    onClose: () => void;
    onClosed: () => void;
    isClosing: boolean;
    onNext: () => void;
    onPrev: () => void;
    onSelectImage: (index: number) => void;
}) {
    const hasImages = project.images && project.images.length > 0;
    const hasMultipleImages = hasImages && project.images.length > 1;
    const currentImage = hasImages ? project.images[currentImageIndex] : null;

    return (
        <Modal onClose={onClose} onClosed={onClosed} isClosing={isClosing} labelledBy="project-modal-title" className="max-w-4xl">
            {hasImages && currentImage && (
                <figure className="border-b border-line bg-black">
                    <div className="flex items-center justify-center p-4 pt-14 sm:p-8 sm:pt-14">
                        <img
                            src={currentImage.url}
                            alt={currentImage.alt || project.title}
                            // Known dimensions reserve the exact box before the pixels paint
                            style={reservedImageStyle(currentImage.size)}
                            className="max-h-[420px] max-w-full object-contain"
                            onError={(e) => { e.currentTarget.closest('figure')?.classList.add('hidden'); }}
                        />
                    </div>
                    {hasMultipleImages && (
                        <figcaption className="flex items-center justify-between border-t border-line px-4 py-2 font-mono text-xs text-dim">
                            <button onClick={onPrev} className="px-2 py-1 hover:text-signal">← Prev</button>
                            <span className="flex gap-1.5">
                                {project.images.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => onSelectImage(index)}
                                        aria-label={`Image ${index + 1}`}
                                        className={cn('h-1.5 w-4', index === currentImageIndex ? 'bg-signal' : 'bg-line hover:bg-dim')}
                                    />
                                ))}
                            </span>
                            <button onClick={onNext} className="px-2 py-1 hover:text-signal">Next →</button>
                        </figcaption>
                    )}
                </figure>
            )}

            <div className={cn('p-6 sm:p-10', !hasImages && 'pt-14 sm:pt-14')}>
                {project.published_at && (
                    <p className="label">
                        {new Date(project.published_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
                    </p>
                )}
                <h2 id="project-modal-title" className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                    {project.title}
                </h2>
                {project.tags && project.tags.length > 0 && (
                    <p className="mt-4 font-mono text-xs text-dim">{project.tags.join(' · ')}</p>
                )}
                {project.summary && <p className="mt-6 max-w-2xl text-lg text-dim">{project.summary}</p>}

                {(project.demo_url || project.code_url) && (
                    <div className="mt-8 flex flex-wrap gap-3">
                        {project.demo_url && (
                            <a
                                href={project.demo_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-signal px-4 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-fg"
                            >
                                Live demo <span aria-hidden>↗</span>
                            </a>
                        )}
                        {project.code_url && (
                            <a
                                href={project.code_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 border border-line px-4 py-2.5 text-sm font-semibold text-fg transition-colors hover:border-fg"
                            >
                                Source <span aria-hidden>↗</span>
                            </a>
                        )}
                    </div>
                )}

                {project.description_md && (
                    <MarkdownContent content={project.description_md} className="mt-10 border-t border-line pt-8" />
                )}
            </div>
        </Modal>
    );
}
