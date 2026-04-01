'use client';

import React, { useState, useCallback, useMemo } from 'react';
import {
  DndContext, closestCenter, KeyboardSensor, PointerSensor,
  useSensor, useSensors, type DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove, SortableContext, sortableKeyboardCoordinates,
  useSortable, rectSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  GripVertical, Plus, Pencil, Trash2, Star, StarOff,
  Calendar, Filter, Image as ImageIcon, Save,
} from 'lucide-react';
import { ModalShell } from '@/components/common/ModalShell';
import { ErrorBanner, SkeletonStatGrid } from '@/components/common';
import { EnhancedCollectionsStats } from './EnhancedCollectionsStats';
import type { ShopCollection } from '@/types';

function statusPill(s: string) {
  const m: Record<string, string> = {
    active: 'bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-300',
    hidden: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
    upcoming: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
    archived: 'bg-error-100 text-error-700 dark:bg-error-900/30 dark:text-error-300',
  };
  return m[s] ?? 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300';
}

/* ── Sortable Card ─────────────────────────────────────────────── */

function SortableCard({ col, onEdit, onDelete, onToggle, onFilter }: {
  col: ShopCollection; onEdit: (c: ShopCollection) => void;
  onDelete: (id: string) => void; onToggle: (id: string) => void;
  onFilter: (name: string) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: col.id });
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1 };

  return (
    <div ref={setNodeRef} style={style} className={`rounded-xl border border-border-color bg-surface overflow-hidden group ${isDragging ? 'z-50 shadow-xl' : 'hover:shadow-md'} transition-shadow`}>
      <div className="relative h-32 bg-gradient-to-br from-surface-alt to-surface-hover overflow-hidden">
        {col.coverImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={col.coverImage} alt={col.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center"><ImageIcon className="w-8 h-8 text-text-color-muted" /></div>
        )}
        <button {...attributes} {...listeners} className="absolute top-2 left-2 w-8 h-8 rounded-lg bg-surface/80 backdrop-blur-sm flex items-center justify-center text-text-color-muted hover:text-text-color cursor-grab active:cursor-grabbing focus:outline-none focus:ring-2 focus:ring-brand-500" aria-label={`Reorder ${col.name}`}>
          <GripVertical className="w-4 h-4" />
        </button>
        {col.featured && <span className="absolute top-2 right-2 px-2 py-0.5 text-[10px] font-semibold rounded-full bg-warning-100 text-warning-700 dark:bg-warning-900/40 dark:text-warning-300">Featured</span>}
        {col.timeframe && <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-medium rounded-full bg-surface/80 backdrop-blur-sm text-text-color-secondary"><Calendar className="w-3 h-3" />Limited</span>}
      </div>
      <div className="p-4 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h4 className="font-semibold text-sm text-text-color truncate">{col.name}</h4>
            <p className="text-xs text-text-color-muted truncate">/{col.slug}</p>
          </div>
          <span className={`inline-flex px-2 py-0.5 text-[10px] font-medium rounded-full flex-shrink-0 ${statusPill(col.status)}`}>{col.status}</span>
        </div>
        {col.description && <p className="text-xs text-text-color-secondary line-clamp-2">{col.description}</p>}
        <div className="flex items-center justify-between pt-1">
          <span className="text-xs text-text-color-muted">{col.productCount} items</span>
          {col.timeframe && <span className="text-[10px] text-text-color-muted">{new Date(col.timeframe.start).toLocaleDateString()} – {new Date(col.timeframe.end).toLocaleDateString()}</span>}
        </div>
        <div className="flex items-center gap-1 pt-2 border-t border-border-color">
          <button onClick={() => onToggle(col.id)} className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-text-color-muted hover:text-warning-500 hover:bg-warning-50 dark:hover:bg-warning-900/20 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500" aria-label={col.featured ? 'Unfeature' : 'Feature'}>
            {col.featured ? <StarOff className="w-4 h-4" /> : <Star className="w-4 h-4" />}
          </button>
          <button onClick={() => onFilter(col.name)} className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-text-color-muted hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500" aria-label="Filter products">
            <Filter className="w-4 h-4" />
          </button>
          <button onClick={() => onEdit(col)} className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-text-color-muted hover:text-text-color hover:bg-surface-hover transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500" aria-label="Edit">
            <Pencil className="w-4 h-4" />
          </button>
          <button onClick={() => onDelete(col.id)} className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-text-color-muted hover:text-error-600 hover:bg-error-50 dark:hover:bg-error-900/20 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500" aria-label="Delete">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Collection Modal ──────────────────────────────────────────── */

function CollectionModal({ isOpen, onClose, onSave, collection, isSubmitting }: {
  isOpen: boolean; onClose: () => void; onSave: (c: ShopCollection) => Promise<boolean>;
  collection?: ShopCollection | null; isSubmitting: boolean;
}) {
  const isEdit = !!collection;
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [desc, setDesc] = useState('');
  const [cover, setCover] = useState('');
  const [feat, setFeat] = useState(false);
  const [st, setSt] = useState<ShopCollection['status']>('active');
  const [tfStart, setTfStart] = useState('');
  const [tfEnd, setTfEnd] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  React.useEffect(() => {
    if (!isOpen) return;
    if (collection) {
      setName(collection.name); setSlug(collection.slug);
      setDesc(collection.description ?? ''); setCover(collection.coverImage ?? '');
      setFeat(collection.featured); setSt(collection.status);
      setTfStart(collection.timeframe?.start?.slice(0, 16) ?? '');
      setTfEnd(collection.timeframe?.end?.slice(0, 16) ?? '');
    } else {
      setName(''); setSlug(''); setDesc(''); setCover('');
      setFeat(false); setSt('active'); setTfStart(''); setTfEnd('');
    }
    setErrors({});
  }, [isOpen, collection]);

  const handleName = (v: string) => { setName(v); if (!isEdit) setSlug(v.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')); };

  const submit = async () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = 'Required';
    if (!slug.trim()) e.slug = 'Required';
    setErrors(e);
    if (Object.keys(e).length) return;
    const now = new Date().toISOString();
    const tf = tfStart && tfEnd ? { start: new Date(tfStart).toISOString(), end: new Date(tfEnd).toISOString() } : undefined;
    const ok = await onSave({
      id: collection?.id ?? `col-${Date.now()}`, name: name.trim(), slug: slug.trim(),
      description: desc.trim() || undefined, coverImage: cover.trim() || undefined,
      timeframe: tf, sortOrder: collection?.sortOrder ?? 999,
      productCount: collection?.productCount ?? 0, featured: feat, status: st,
      createdAt: collection?.createdAt ?? now, updatedAt: now,
    });
    if (ok) onClose();
  };

  const inp = "w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none";

  return (
    <ModalShell isOpen={isOpen} onClose={onClose} title={isEdit ? `Edit: ${collection?.name}` : 'Add Collection'} size="md" footer={
      <div className="flex items-center justify-end gap-2 w-full">
        <button onClick={onClose} className="px-4 py-2 text-sm font-medium rounded-lg border border-border-color text-text-color-secondary hover:bg-surface-hover transition-colors">Cancel</button>
        <button onClick={submit} disabled={isSubmitting} className="px-4 py-2 text-sm font-medium rounded-lg bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-50 transition-colors">
          {isSubmitting ? 'Saving…' : isEdit ? 'Save' : 'Create'}
        </button>
      </div>
    }>
      <div className="space-y-4">
        <div><label className="block text-sm font-medium text-text-color-secondary mb-1">Name</label><input type="text" value={name} onChange={e => handleName(e.target.value)} className={inp} placeholder="Collection name" />{errors.name && <p className="text-xs text-error-500 mt-1">{errors.name}</p>}</div>
        <div><label className="block text-sm font-medium text-text-color-secondary mb-1">Slug</label><input type="text" value={slug} onChange={e => setSlug(e.target.value)} className={inp} placeholder="collection-slug" />{errors.slug && <p className="text-xs text-error-500 mt-1">{errors.slug}</p>}</div>
        <div><label className="block text-sm font-medium text-text-color-secondary mb-1">Description</label><textarea value={desc} onChange={e => setDesc(e.target.value)} rows={2} className={inp + ' resize-none'} placeholder="Short description" /></div>
        <div><label className="block text-sm font-medium text-text-color-secondary mb-1">Cover Image URL</label><input type="text" value={cover} onChange={e => setCover(e.target.value)} className={inp} placeholder="/images/collections/cover.jpg" /></div>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="block text-sm font-medium text-text-color-secondary mb-1">Status</label><select value={st} onChange={e => setSt(e.target.value as ShopCollection['status'])} className={inp}><option value="active">Active</option><option value="hidden">Hidden</option><option value="upcoming">Upcoming</option><option value="archived">Archived</option></select></div>
          <div className="flex items-end"><label className="flex items-center gap-2 cursor-pointer min-h-[44px]"><input type="checkbox" checked={feat} onChange={e => setFeat(e.target.checked)} className="w-4 h-4 rounded border-border-color text-brand-600 focus:ring-brand-500" /><span className="text-sm font-medium text-text-color-secondary">Featured</span></label></div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="block text-sm font-medium text-text-color-secondary mb-1">Start</label><input type="datetime-local" value={tfStart} onChange={e => setTfStart(e.target.value)} className={inp} /></div>
          <div><label className="block text-sm font-medium text-text-color-secondary mb-1">End</label><input type="datetime-local" value={tfEnd} onChange={e => setTfEnd(e.target.value)} className={inp} /></div>
        </div>
      </div>
    </ModalShell>
  );
}

/* ── Main Tab ──────────────────────────────────────────────────── */

interface CollectionsTabProps {
  collections: ShopCollection[];
  collectionStats: any;
  loading: boolean;
  error: Error | null;
  onRefetch: () => void;
  onCreateCollection: (c: ShopCollection) => Promise<boolean>;
  onEditCollection: (c: ShopCollection) => Promise<boolean>;
  onDeleteCollection: (id: string) => Promise<boolean>;
  onReorderCollections: (c: ShopCollection[]) => Promise<boolean>;
  onToggleFeatured: (id: string) => Promise<boolean>;
  onFilterByCollection: (name: string) => void;
  isSubmitting: boolean;
  actionError: Error | null;
}

export function CollectionsTab({
  collections,
  collectionStats,
  loading,
  error,
  onRefetch,
  onCreateCollection,
  onEditCollection,
  onDeleteCollection,
  onReorderCollections,
  onToggleFeatured,
  onFilterByCollection,
  isSubmitting,
  actionError,
}: CollectionsTabProps) {

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<ShopCollection | null>(null);
  const [localOrder, setLocalOrder] = useState<ShopCollection[] | null>(null);
  const [delConfirm, setDelConfirm] = useState<ShopCollection | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const display = localOrder ?? collections;
  const orderChanged = localOrder !== null;
  const ids = useMemo(() => display.map(c => c.id), [display]);

  const onDragEnd = useCallback((e: DragEndEvent) => {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const cur = localOrder ?? collections;
    const oi = cur.findIndex(c => c.id === active.id);
    const ni = cur.findIndex(c => c.id === over.id);
    if (oi === -1 || ni === -1) return;
    setLocalOrder(arrayMove(cur, oi, ni));
  }, [localOrder, collections]);

  const saveOrder = useCallback(async () => {
    if (!localOrder) return;
    if (await onReorderCollections(localOrder)) setLocalOrder(null);
  }, [localOrder, onReorderCollections]);

  const handleEdit = useCallback((c: ShopCollection) => { setEditing(c); setModalOpen(true); }, []);
  const handleAdd = useCallback(() => { setEditing(null); setModalOpen(true); }, []);
  const handleSave = useCallback(async (c: ShopCollection) => editing ? onEditCollection(c) : onCreateCollection(c), [editing, onEditCollection, onCreateCollection]);
  const handleDel = useCallback(async () => { if (delConfirm) { await onDeleteCollection(delConfirm.id); setDelConfirm(null); } }, [delConfirm, onDeleteCollection]);

  if (loading) return <SkeletonStatGrid count={6} preset="thirds" />;

  return (
    <div className="space-y-6">
      {error && <ErrorBanner message={error.message} onRetry={onRefetch} />}
      {actionError && <ErrorBanner message={actionError.message} variant="warning" onDismiss={() => {}} />}

      {loading ? <SkeletonStatGrid count={6} /> : <EnhancedCollectionsStats stats={collectionStats} />}

      <div className="flex items-center justify-between">
        <p className="text-sm text-text-color-secondary">{collections.length} collections</p>
        <div className="flex items-center gap-2">
          {orderChanged && (
            <>
              <button onClick={() => setLocalOrder(null)} className="px-3 py-2 text-sm font-medium rounded-lg border border-border-color text-text-color-secondary hover:bg-surface-hover transition-colors">Cancel</button>
              <button onClick={saveOrder} disabled={isSubmitting} className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-50 transition-colors"><Save className="w-3.5 h-3.5" />{isSubmitting ? 'Saving…' : 'Save Order'}</button>
            </>
          )}
          <button onClick={handleAdd} className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors"><Plus className="w-3.5 h-3.5" />Add Collection</button>
        </div>
      </div>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
        <SortableContext items={ids} strategy={rectSortingStrategy}>
          {display.length === 0 ? (
            <div className="px-6 py-12 text-center text-sm text-text-color-secondary rounded-xl border border-border-color">No collections yet.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {display.map(c => (
                <SortableCard key={c.id} col={c} onEdit={handleEdit} onDelete={() => setDelConfirm(c)} onToggle={onToggleFeatured} onFilter={onFilterByCollection} />
              ))}
            </div>
          )}
        </SortableContext>
      </DndContext>

      <CollectionModal isOpen={modalOpen} onClose={() => { setModalOpen(false); setEditing(null); }} onSave={handleSave} collection={editing} isSubmitting={isSubmitting} />

      {delConfirm && (
        <div className="fixed inset-0 z-[999999] overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <div className="fixed inset-0 bg-overlay/50" onClick={() => setDelConfirm(null)} aria-hidden="true" />
            <div className="relative w-full max-w-md rounded-2xl bg-surface shadow-2xl border border-border-color p-6">
              <h3 className="text-lg font-semibold text-text-color">Delete Collection</h3>
              <p className="mt-2 text-sm text-text-color-secondary">Delete <strong>{delConfirm.name}</strong>?{delConfirm.productCount > 0 && ` Has ${delConfirm.productCount} products.`}</p>
              <div className="flex items-center justify-end gap-3 mt-6">
                <button onClick={() => setDelConfirm(null)} className="px-4 py-2 text-sm font-medium rounded-lg border border-border-color text-text-color-secondary hover:bg-surface-hover transition-colors">Cancel</button>
                <button onClick={handleDel} disabled={isSubmitting} className="px-4 py-2 text-sm font-medium rounded-lg bg-error-600 text-white hover:bg-error-700 disabled:opacity-50 transition-colors">{isSubmitting ? 'Deleting…' : 'Delete'}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
