"use client";

import React, { useCallback, useState } from 'react';
import { GripVertical, Star, StarOff, Edit2, Trash2, Plus, X, Check } from 'lucide-react';
import type { BlogCategoryEntity, BlogCategory } from '@/types';

interface CategoryListProps {
  categories: BlogCategoryEntity[];
  onReorder: (reordered: BlogCategoryEntity[]) => Promise<boolean>;
  onToggleFeatured: (id: string) => Promise<boolean>;
  onCreate: (cat: BlogCategoryEntity) => Promise<boolean>;
  onEdit: (cat: BlogCategoryEntity) => Promise<boolean>;
  onDelete: (id: string) => Promise<boolean>;
  isSubmitting: boolean;
}

export default function CategoryList({
  categories, onReorder, onToggleFeatured, onCreate, onEdit, onDelete, isSubmitting,
}: CategoryListProps) {
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');

  // ── Drag reorder ──
  const handleDragStart = (idx: number) => setDragIdx(idx);
  const handleDragOver = (e: React.DragEvent, idx: number) => {
    e.preventDefault();
    if (dragIdx === null || dragIdx === idx) return;
    const reordered = [...categories];
    const [moved] = reordered.splice(dragIdx, 1);
    reordered.splice(idx, 0, moved);
    setDragIdx(idx);
    onReorder(reordered);
  };
  const handleDragEnd = () => setDragIdx(null);

  // ── Inline edit ──
  const startEdit = (cat: BlogCategoryEntity) => {
    setEditId(cat.id);
    setEditName(cat.name);
  };
  const cancelEdit = () => { setEditId(null); setEditName(''); };
  const saveEdit = useCallback(async () => {
    if (!editId || !editName.trim()) return;
    const cat = categories.find((c) => c.id === editId);
    if (!cat) return;
    await onEdit({ ...cat, name: editName.trim(), updatedAt: new Date().toISOString() });
    cancelEdit();
  }, [editId, editName, categories, onEdit]);

  // ── Add ──
  const handleAdd = useCallback(async () => {
    if (!newName.trim()) return;
    const slug = newName.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') as BlogCategory;
    const cat: BlogCategoryEntity = {
      id: `bcat-${Date.now()}`,
      name: newName.trim(),
      slug,
      featured: false,
      sortOrder: categories.length,
      articleCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const ok = await onCreate(cat);
    if (ok) { setNewName(''); setShowAdd(false); }
  }, [newName, categories.length, onCreate]);

  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-800">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Categories</h3>
        <button type="button" onClick={() => setShowAdd(true)} className="inline-flex items-center gap-1 text-xs font-medium text-brand-600 dark:text-brand-400 hover:text-brand-700" disabled={showAdd}>
          <Plus className="w-3.5 h-3.5" /> Add
        </button>
      </div>

      {/* Add row */}
      {showAdd && (
        <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-100 dark:border-gray-800 bg-brand-50/30 dark:bg-brand-500/5">
          <input type="text" value={newName} onChange={(e) => setNewName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleAdd()} placeholder="Category name..." className="flex-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-1.5 text-sm outline-none focus:border-brand-500" autoFocus aria-label="New category name" />
          <button type="button" onClick={handleAdd} disabled={!newName.trim() || isSubmitting} className="w-7 h-7 rounded-lg bg-brand-500 text-white flex items-center justify-center hover:bg-brand-600 disabled:opacity-40" aria-label="Save"><Check className="w-3.5 h-3.5" /></button>
          <button type="button" onClick={() => { setShowAdd(false); setNewName(''); }} className="w-7 h-7 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-400 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800" aria-label="Cancel"><X className="w-3.5 h-3.5" /></button>
        </div>
      )}

      {/* Category list */}
      <ul>
        {categories.map((cat, idx) => (
          <li
            key={cat.id}
            draggable
            onDragStart={() => handleDragStart(idx)}
            onDragOver={(e) => handleDragOver(e, idx)}
            onDragEnd={handleDragEnd}
            className={`flex items-center gap-3 px-5 py-3 border-b border-gray-50 dark:border-gray-800/50 last:border-b-0 transition-colors ${dragIdx === idx ? 'bg-brand-50/50 dark:bg-brand-500/5' : 'hover:bg-gray-50 dark:hover:bg-gray-800/30'}`}
          >
            <GripVertical className="w-4 h-4 text-gray-300 dark:text-gray-600 cursor-grab flex-shrink-0" />

            {editId === cat.id ? (
              <div className="flex-1 flex items-center gap-2">
                <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') saveEdit(); if (e.key === 'Escape') cancelEdit(); }} className="flex-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-1 text-sm outline-none focus:border-brand-500" autoFocus aria-label="Edit category name" />
                <button type="button" onClick={saveEdit} disabled={!editName.trim() || isSubmitting} className="w-6 h-6 rounded bg-brand-500 text-white flex items-center justify-center" aria-label="Save"><Check className="w-3 h-3" /></button>
                <button type="button" onClick={cancelEdit} className="w-6 h-6 rounded border border-gray-200 dark:border-gray-700 text-gray-400 flex items-center justify-center" aria-label="Cancel"><X className="w-3 h-3" /></button>
              </div>
            ) : (
              <>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{cat.name}</p>
                  <p className="text-[11px] text-gray-400 dark:text-gray-500">{cat.slug} &middot; {cat.articleCount} article{cat.articleCount !== 1 ? 's' : ''}</p>
                </div>
                <button type="button" onClick={() => onToggleFeatured(cat.id)} className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${cat.featured ? 'text-warning-500 bg-warning-50 dark:bg-warning-500/10' : 'text-gray-300 dark:text-gray-600 hover:text-warning-400'}`} aria-label={cat.featured ? 'Remove featured' : 'Mark featured'} title={cat.featured ? 'Featured' : 'Not featured'}>
                  {cat.featured ? <Star className="w-4 h-4 fill-current" /> : <StarOff className="w-4 h-4" />}
                </button>
                <button type="button" onClick={() => startEdit(cat)} className="w-7 h-7 rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center justify-center" aria-label="Edit"><Edit2 className="w-3.5 h-3.5" /></button>
                <button type="button" onClick={() => onDelete(cat.id)} disabled={cat.articleCount > 0} className="w-7 h-7 rounded-lg text-gray-400 hover:text-error-500 hover:bg-error-50 dark:hover:bg-error-500/10 flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed" aria-label="Delete" title={cat.articleCount > 0 ? 'Cannot delete: has articles' : 'Delete'}>
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </li>
        ))}
      </ul>

      {categories.length === 0 && (
        <p className="px-5 py-8 text-center text-sm text-gray-400 dark:text-gray-500">No categories yet.</p>
      )}
    </div>
  );
}
