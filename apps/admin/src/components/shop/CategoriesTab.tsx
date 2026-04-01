'use client';

import React, { useState, useCallback, useMemo } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Plus, Pencil, Trash2, Check, X, Save } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { ModalShell } from '@/components/common/ModalShell';
import { ErrorBanner, SkeletonTable, SkeletonStatGrid } from '@/components/common';
import { EnhancedCategoriesStats } from './EnhancedCategoriesStats';
import type { ShopCategory } from '@/types';

// ── Icon resolver ─────────────────────────────────────────────────────

function CategoryIcon({ name, className }: { name: string; className?: string }) {
  const IconComponent = (LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[name];
  if (!IconComponent) return <LucideIcons.HelpCircle className={className} />;
  return <IconComponent className={className} />;
}

// ── Sortable row ──────────────────────────────────────────────────────

interface SortableRowProps {
  category: ShopCategory;
  onEdit: (category: ShopCategory) => void;
  onInlineEdit: (category: ShopCategory) => void;
  onDelete: (id: string) => void;
}

function SortableRow({ category, onEdit, onInlineEdit, onDelete }: SortableRowProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(category.name);
  const [editSlug, setEditSlug] = useState(category.slug);
  const [editIcon, setEditIcon] = useState(category.icon);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: category.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleSaveInline = () => {
    onInlineEdit({
      ...category,
      name: editName.trim(),
      slug: editSlug.trim(),
      icon: editIcon.trim(),
      updatedAt: new Date().toISOString(),
    });
    setIsEditing(false);
  };

  const handleCancelInline = () => {
    setEditName(category.name);
    setEditSlug(category.slug);
    setEditIcon(category.icon);
    setIsEditing(false);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center gap-3 px-4 py-3 border-b border-border-color bg-surface hover:bg-surface-hover transition-colors ${isDragging ? 'z-50 shadow-lg rounded-lg' : ''}`}
    >
      {/* Drag handle */}
      <button
        {...attributes}
        {...listeners}
        className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-text-color-muted hover:text-text-color hover:bg-surface-alt cursor-grab active:cursor-grabbing transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500"
        aria-label={`Reorder ${category.name}`}
      >
        <GripVertical className="w-4 h-4" />
      </button>

      {/* Icon */}
      <div className="w-9 h-9 rounded-lg bg-surface-alt flex items-center justify-center flex-shrink-0">
        <CategoryIcon name={isEditing ? editIcon : category.icon} className="w-4 h-4 text-text-color-secondary" />
      </div>

      {/* Content */}
      {isEditing ? (
        <div className="flex-1 grid grid-cols-3 gap-2 min-w-0">
          <input
            type="text"
            value={editName}
            onChange={e => setEditName(e.target.value)}
            className="rounded-lg border border-border-color bg-surface px-2 py-1.5 text-sm text-text-color focus:border-brand-500 outline-none"
            placeholder="Name"
            aria-label="Category name"
          />
          <input
            type="text"
            value={editSlug}
            onChange={e => setEditSlug(e.target.value)}
            className="rounded-lg border border-border-color bg-surface px-2 py-1.5 text-sm text-text-color focus:border-brand-500 outline-none"
            placeholder="slug"
            aria-label="Category slug"
          />
          <input
            type="text"
            value={editIcon}
            onChange={e => setEditIcon(e.target.value)}
            className="rounded-lg border border-border-color bg-surface px-2 py-1.5 text-sm text-text-color focus:border-brand-500 outline-none"
            placeholder="Icon name"
            aria-label="Category icon"
          />
        </div>
      ) : (
        <div className="flex-1 min-w-0">
          <p className="font-medium text-sm text-text-color truncate">{category.name}</p>
          <p className="text-xs text-text-color-muted truncate">/{category.slug} · {category.productCount} products</p>
        </div>
      )}

      {/* Status pill */}
      <span className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full flex-shrink-0 ${
        category.status === 'active'
          ? 'bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-300'
          : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
      }`}>
        {category.status}
      </span>

      {/* Actions */}
      <div className="flex items-center gap-1 flex-shrink-0">
        {isEditing ? (
          <>
            <button
              onClick={handleSaveInline}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-success-600 hover:bg-success-50 dark:hover:bg-success-900/20 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500"
              aria-label="Save changes"
            >
              <Check className="w-4 h-4" />
            </button>
            <button
              onClick={handleCancelInline}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-text-color-muted hover:bg-surface-alt transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500"
              aria-label="Cancel editing"
            >
              <X className="w-4 h-4" />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-text-color-muted hover:text-text-color hover:bg-surface-alt transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500"
              aria-label={`Edit ${category.name}`}
            >
              <Pencil className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(category.id)}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-text-color-muted hover:text-error-600 hover:bg-error-50 dark:hover:bg-error-900/20 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500"
              aria-label={`Delete ${category.name}`}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// ── Add Category Modal ────────────────────────────────────────────────

interface AddCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (category: ShopCategory) => Promise<boolean>;
  isSubmitting: boolean;
}

function AddCategoryModal({ isOpen, onClose, onSave, isSubmitting }: AddCategoryModalProps) {
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [icon, setIcon] = useState('Package');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  React.useEffect(() => {
    if (isOpen) { setName(''); setSlug(''); setIcon('Package'); setDescription(''); setErrors({}); }
  }, [isOpen]);

  // Auto-generate slug from name
  const handleNameChange = (val: string) => {
    setName(val);
    setSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''));
  };

  const handleSubmit = async () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = 'Name is required';
    if (!slug.trim()) e.slug = 'Slug is required';
    if (!icon.trim()) e.icon = 'Icon is required';
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    const now = new Date().toISOString();
    const success = await onSave({
      id: `cat-${Date.now()}`,
      name: name.trim(),
      slug: slug.trim(),
      icon: icon.trim(),
      description: description.trim() || undefined,
      sortOrder: 999,
      productCount: 0,
      status: 'active',
      createdAt: now,
      updatedAt: now,
    });
    if (success) onClose();
  };

  return (
    <ModalShell isOpen={isOpen} onClose={onClose} title="Add Category" size="md" footer={
      <div className="flex items-center justify-end gap-2 w-full">
        <button onClick={onClose} className="px-4 py-2 text-sm font-medium rounded-lg border border-border-color text-text-color-secondary hover:bg-surface-hover transition-colors">Cancel</button>
        <button onClick={handleSubmit} disabled={isSubmitting} className="px-4 py-2 text-sm font-medium rounded-lg bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-50 transition-colors">
          {isSubmitting ? 'Creating…' : 'Create Category'}
        </button>
      </div>
    }>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-text-color-secondary mb-1">Name</label>
          <input type="text" value={name} onChange={e => handleNameChange(e.target.value)} className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none" placeholder="e.g. Avatars" />
          {errors.name && <p className="text-xs text-error-500 mt-1">{errors.name}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-text-color-secondary mb-1">Slug</label>
          <input type="text" value={slug} onChange={e => setSlug(e.target.value)} className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none" placeholder="avatars" />
          {errors.slug && <p className="text-xs text-error-500 mt-1">{errors.slug}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-text-color-secondary mb-1">Icon (Lucide name)</label>
          <div className="flex items-center gap-2">
            <input type="text" value={icon} onChange={e => setIcon(e.target.value)} className="flex-1 rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none" placeholder="User" />
            <div className="w-9 h-9 rounded-lg bg-surface-alt flex items-center justify-center flex-shrink-0">
              <CategoryIcon name={icon} className="w-4 h-4 text-text-color-secondary" />
            </div>
          </div>
          {errors.icon && <p className="text-xs text-error-500 mt-1">{errors.icon}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-text-color-secondary mb-1">Description (optional)</label>
          <input type="text" value={description} onChange={e => setDescription(e.target.value)} className="w-full rounded-lg border border-border-color bg-surface px-3 py-2 text-sm text-text-color focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none" placeholder="Short description" />
        </div>
      </div>
    </ModalShell>
  );
}

// ── Main CategoriesTab ────────────────────────────────────────────────

interface CategoriesTabProps {
  categories: ShopCategory[];
  categoryStats: any;
  loading: boolean;
  error: Error | null;
  onRefetch: () => void;
  onCreateCategory: (category: ShopCategory) => Promise<boolean>;
  onEditCategory: (category: ShopCategory) => Promise<boolean>;
  onDeleteCategory: (id: string) => Promise<boolean>;
  onReorderCategories: (categories: ShopCategory[]) => Promise<boolean>;
  isSubmitting: boolean;
  actionError: Error | null;
}

export function CategoriesTab({
  categories,
  categoryStats,
  loading,
  error,
  onRefetch,
  onCreateCategory,
  onEditCategory,
  onDeleteCategory,
  onReorderCategories,
  isSubmitting,
  actionError,
}: CategoriesTabProps) {
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [localOrder, setLocalOrder] = useState<ShopCategory[] | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<ShopCategory | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const displayCategories = localOrder ?? categories;
  const hasOrderChanged = localOrder !== null;

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const current = localOrder ?? categories;
    const oldIndex = current.findIndex(c => c.id === active.id);
    const newIndex = current.findIndex(c => c.id === over.id);
    if (oldIndex === -1 || newIndex === -1) return;
    setLocalOrder(arrayMove(current, oldIndex, newIndex));
  }, [localOrder, categories]);

  const handleSaveOrder = useCallback(async () => {
    if (!localOrder) return;
    const success = await onReorderCategories(localOrder);
    if (success) setLocalOrder(null);
  }, [localOrder, onReorderCategories]);

  const handleCancelOrder = useCallback(() => {
    setLocalOrder(null);
  }, []);

  const handleDelete = useCallback(async () => {
    if (!deleteConfirm) return;
    await onDeleteCategory(deleteConfirm.id);
    setDeleteConfirm(null);
  }, [deleteConfirm, onDeleteCategory]);

  const ids = useMemo(() => displayCategories.map(c => c.id), [displayCategories]);

  return (
    <div className="space-y-6">
      {error && <ErrorBanner message={error.message} onRetry={onRefetch} />}
      {actionError && <ErrorBanner message={actionError.message} variant="warning" onDismiss={() => {}} />}

      {loading ? <SkeletonStatGrid count={6} /> : <EnhancedCategoriesStats stats={categoryStats} />}

      {/* Header row */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-text-color-secondary">{categories.length} categories</p>
        <div className="flex items-center gap-2">
          {hasOrderChanged && (
            <>
              <button
                onClick={handleCancelOrder}
                className="px-3 py-2 text-sm font-medium rounded-lg border border-border-color text-text-color-secondary hover:bg-surface-hover transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveOrder}
                disabled={isSubmitting}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-50 transition-colors"
              >
                <Save className="w-3.5 h-3.5" />
                {isSubmitting ? 'Saving…' : 'Save Order'}
              </button>
            </>
          )}
          <button
            onClick={() => setAddModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Category
          </button>
        </div>
      </div>

      {/* Sortable list */}
      <div className="rounded-xl border border-border-color overflow-hidden">
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={ids} strategy={verticalListSortingStrategy}>
            {displayCategories.length === 0 ? (
              <div className="px-6 py-12 text-center text-sm text-text-color-secondary">
                No categories yet. Add one to get started.
              </div>
            ) : (
              displayCategories.map(category => (
                <SortableRow
                  key={category.id}
                  category={category}
                  onEdit={() => {}}
                  onInlineEdit={onEditCategory}
                  onDelete={() => setDeleteConfirm(category)}
                />
              ))
            )}
          </SortableContext>
        </DndContext>
      </div>

      {/* Add modal */}
      <AddCategoryModal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onSave={onCreateCategory}
        isSubmitting={isSubmitting}
      />

      {/* Delete confirmation */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-[999999] overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <div className="fixed inset-0 bg-overlay/50" onClick={() => setDeleteConfirm(null)} aria-hidden="true" />
            <div className="relative w-full max-w-md rounded-2xl bg-surface shadow-2xl border border-border-color p-6">
              <h3 className="text-lg font-semibold text-text-color">Delete Category</h3>
              <p className="mt-2 text-sm text-text-color-secondary">
                Are you sure you want to delete <strong>{deleteConfirm.name}</strong>?
                {deleteConfirm.productCount > 0 && ` This category has ${deleteConfirm.productCount} products.`}
              </p>
              <div className="flex items-center justify-end gap-3 mt-6">
                <button onClick={() => setDeleteConfirm(null)} className="px-4 py-2 text-sm font-medium rounded-lg border border-border-color text-text-color-secondary hover:bg-surface-hover transition-colors">Cancel</button>
                <button onClick={handleDelete} disabled={isSubmitting} className="px-4 py-2 text-sm font-medium rounded-lg bg-error-600 text-white hover:bg-error-700 disabled:opacity-50 transition-colors">
                  {isSubmitting ? 'Deleting…' : 'Delete'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
