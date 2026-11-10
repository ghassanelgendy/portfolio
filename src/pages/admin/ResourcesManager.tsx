import { useState, useEffect } from 'react';
import DataTable, { StatusBadge, TagList } from '../../components/admin/DataTable';
import type { Column } from '../../components/admin/DataTable';
import {
    PageHeader,
    Button,
    Modal,
    FormField,
    Input,
    Textarea,
    Select,
    TagInput,
    ConfirmDialog,
    Alert,
} from '../../components/admin/FormComponents';
import { resourcesService, type Resource, type ResourceInsert } from '../../services/admin';

const initialFormData: Omit<ResourceInsert, 'id'> = {
    title: '',
    url: '',
    description: '',
    kind: 'tool',
    category: '',
    tags: [],
    status: 'draft',
};

export default function ResourcesManager() {
    const [resources, setResources] = useState<Resource[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [selected, setSelected] = useState<Resource | null>(null);
    const [formData, setFormData] = useState<Omit<ResourceInsert, 'id'>>(initialFormData);
    const [formErrors, setFormErrors] = useState<Record<string, string>>({});
    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        load();
    }, []);

    const load = async () => {
        try {
            setLoading(true);
            setResources(await resourcesService.getAll());
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load resources');
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = () => {
        setSelected(null);
        setFormData(initialFormData);
        setFormErrors({});
        setIsModalOpen(true);
    };

    const handleEdit = (r: Resource) => {
        setSelected(r);
        setFormData({
            title: r.title,
            url: r.url,
            description: r.description || '',
            kind: r.kind,
            category: r.category || '',
            tags: r.tags || [],
            status: r.status,
        });
        setFormErrors({});
        setIsModalOpen(true);
    };

    const handleDelete = (r: Resource) => {
        setSelected(r);
        setIsDeleteDialogOpen(true);
    };

    const confirmDelete = async () => {
        if (!selected) return;
        try {
            setDeleting(true);
            await resourcesService.delete(selected.id);
            setSuccess('Resource deleted');
            setIsDeleteDialogOpen(false);
            load();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to delete resource');
        } finally {
            setDeleting(false);
        }
    };

    const validateForm = async (): Promise<boolean> => {
        const errors: Record<string, string> = {};
        if (!formData.title.trim()) errors.title = 'Title is required';

        const url = formData.url.trim();
        if (!url) {
            errors.url = 'URL is required';
        } else if (!/^https?:\/\//i.test(url)) {
            errors.url = 'URL must start with http:// or https://';
        } else if (await resourcesService.checkUrlExists(url, selected?.id)) {
            errors.url = 'This URL is already in the toolbox';
        }

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!(await validateForm())) return;

        const payload = { ...formData, url: formData.url.trim(), category: formData.category?.trim() || null };
        try {
            setSaving(true);
            if (selected) {
                await resourcesService.update(selected.id, payload);
                setSuccess('Resource updated');
            } else {
                await resourcesService.create(payload as ResourceInsert);
                setSuccess('Resource added');
            }
            setIsModalOpen(false);
            load();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to save resource');
        } finally {
            setSaving(false);
        }
    };

    const columns: Column<Resource>[] = [
        {
            key: 'title',
            header: 'Title',
            render: (r) => (
                <div>
                    <p className="font-medium text-white">{r.title}</p>
                    <p className="max-w-xs truncate text-xs text-slate-500">{r.url}</p>
                </div>
            ),
        },
        { key: 'category', header: 'Category', render: (r) => <span className="text-slate-300">{r.category || '-'}</span> },
        { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
        { key: 'tags', header: 'Tags', render: (r) => <TagList tags={r.tags} /> },
    ];

    return (
        <div>
            <PageHeader
                title="Toolbox"
                description="Tools and resources shown on the public Toolbox page"
                action={<Button onClick={handleCreate}>Add Resource</Button>}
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

            <DataTable
                data={resources}
                columns={columns}
                loading={loading}
                onEdit={handleEdit}
                onDelete={handleDelete}
                getRowKey={(r) => r.id}
                emptyMessage="No resources yet. Add the first tool you found useful."
            />

            <Modal
                open={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={selected ? 'Edit Resource' : 'Add Resource'}
                size="lg"
            >
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                        <FormField label="Title" htmlFor="title" required error={formErrors.title}>
                            <Input
                                id="title"
                                value={formData.title}
                                onChange={(e) => setFormData((p) => ({ ...p, title: e.target.value }))}
                                placeholder="Tailscale"
                                error={!!formErrors.title}
                            />
                        </FormField>
                        <FormField label="Category" htmlFor="category">
                            <Input
                                id="category"
                                list="category-options"
                                value={formData.category || ''}
                                onChange={(e) => setFormData((p) => ({ ...p, category: e.target.value }))}
                                placeholder="AI & agents"
                            />
                            <datalist id="category-options">
                                {Array.from(new Set(resources.map((r) => r.category).filter(Boolean))).map((c) => (
                                    <option key={c as string} value={c as string} />
                                ))}
                            </datalist>
                        </FormField>
                        <FormField label="Kind" htmlFor="kind">
                            <Select
                                id="kind"
                                value={formData.kind || 'tool'}
                                onChange={(e) => setFormData((p) => ({ ...p, kind: e.target.value }))}
                                options={[
                                    { value: 'tool', label: 'Tool' },
                                    { value: 'resource', label: 'Resource' },
                                    { value: 'course', label: 'Course' },
                                    { value: 'article', label: 'Article' },
                                    { value: 'repo', label: 'Repo' },
                                ]}
                            />
                        </FormField>
                    </div>

                    <FormField label="URL" htmlFor="url" required error={formErrors.url}>
                        <Input
                            id="url"
                            value={formData.url}
                            onChange={(e) => setFormData((p) => ({ ...p, url: e.target.value }))}
                            placeholder="https://"
                            error={!!formErrors.url}
                        />
                    </FormField>

                    <FormField label="Why it's useful" htmlFor="description">
                        <Textarea
                            id="description"
                            value={formData.description || ''}
                            onChange={(e) => setFormData((p) => ({ ...p, description: e.target.value }))}
                            placeholder="One or two sentences, ideally how you use it."
                            rows={3}
                        />
                    </FormField>

                    <FormField label="Tags">
                        <TagInput value={formData.tags || []} onChange={(tags) => setFormData((p) => ({ ...p, tags }))} />
                    </FormField>

                    <FormField label="Status" htmlFor="status">
                        <Select
                            id="status"
                            value={formData.status}
                            onChange={(e) => setFormData((p) => ({ ...p, status: e.target.value as 'draft' | 'published' }))}
                            options={[
                                { value: 'draft', label: 'Draft' },
                                { value: 'published', label: 'Published' },
                            ]}
                        />
                    </FormField>

                    <div className="flex justify-end gap-3 border-t border-white/5 pt-6">
                        <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)}>
                            Cancel
                        </Button>
                        <Button type="submit" loading={saving}>
                            {selected ? 'Update' : 'Add'}
                        </Button>
                    </div>
                </form>
            </Modal>

            <ConfirmDialog
                open={isDeleteDialogOpen}
                onClose={() => setIsDeleteDialogOpen(false)}
                onConfirm={confirmDelete}
                title="Delete Resource"
                message={`Delete "${selected?.title}"? This cannot be undone.`}
                confirmLabel="Delete"
                loading={deleting}
            />
        </div>
    );
}
