"use client";

import React, { useCallback, useState } from 'react';
import { Edit2, Trash2, Plus, X, Check, Tag, Search } from 'lucide-react';
import type { BlogTagEntity } from '@/types';

interface TagGridProps {
  tags: BlogTagEntity[];
  onCreate: (tag: BlogTagEntity) => Promise<boolean>;
  onEdit: (tag: BlogTagEntity) => Promise<boolean>;
  onDelete: (id: string) => Promise<boolean>;
  isSubmitting: boolean;
}

export default function TagGrid({ tags, onCreate, onEdit, onDelete, isSubmitting }: TagGridProps) {
  const [search, setSearch] = useState('');
  const [editId, setEditId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');

  const filtered = search
    ? tags.filter((t) => t.name.toLowerCase().includes(search.toLowerCase()))
    : tags;

  const sorted = [...filtered].sort((a, b) => a.name.localeCompare(b.name));

  // ── Add ──
  const handleAdd = useCallback(async () => {
    if (!newName.trim()) return;
    const slug = newName.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (tags.some((t) => t.slug === slug)) return;
    const tag: BlogTagEntity = {
      id: `btag-${Date.now()}`,
      name: newName.trim(),
      slug,
      articleCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const ok = await onCreate(tag);
    if (ok) { setNewName(''); setShowAdd(false); }
  }, [newName, tags, onCreate]);

  // ── Edit ──
  const startEdit = (t: BlogTagEntity) => { setEditId(t.id); setEditName(t.name); };
  const cancelEdit = () => { setEditId(null); setEditName(''); };
  const saveEdit = useCallback(async () => {
    if (!editId || !editName.trim()) return;
    const t = tags.find((tg) => tg.id === editId);
    if (!t) return;
    const slug = editName.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    await onEdit({ ...t, name: editName.trim(), slug, updatedAt: new Date().toISOString() });
    cancelEdit();
  }, [editId, editName, tags, onEdit]);

  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-800">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Tags</h3>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400">{tags.length} total</span>
          <button type="button" onClick={() => setShowAdd(true)} className="inline-flex items-center gap-1 text-xs font-medium text-brand-600 dark:text-brand-400 hover:text-brand-700" disabled={showAdd}>
            <Plus className="w-3.5 h-3.5" /> Add
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="px-5 py-3 border-b border-gray-100 dark:border-gray-800">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search tags..." className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent text-sm outline-none focus:border-brand-500" aria-label="Search tags" />
        </div>
      </div>

      {/* Add row */}
      {showAdd && (
        <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-100 dark:border-gray-800 bg-brand-50/30 dark:bg-brand-500/5">
          <input type="text" value={newName} onChange={(e) => setNewName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleAdd()} placeholder="Tag name..." className="flex-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-1.5 text-sm outline-none focus:border-brand-500" autoFocus aria-label="New tag name" />
          <button type="button" onClick={handleAdd} disabled={!newName.trim() || isSubmitting} className="w-7 h-7 rounded-lg bg-brand-500 text-white flex items-center justify-center hover:bg-brand-600 disabled:opacity-40" aria-label="Save"><Check className="w-3.5 h-3.5" /></button>
          <button type="button" onClick={() => { setShowAdd(false); setNewName(''); }} className="w-7 h-7 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-400 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800" aria-label="Cancel"><X className="w-3.5 h-3.5" /></button>
        </div>
      )}

      {/* Tag grid */}
      <div className="p-5">
        {sorted.length === 0 ? (
          <p className="text-center text-sm text-gray-400 dark:text-gray-500 py-4">{search ? 'No tags match your search.' : 'No tags yet.'}</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {sorted.map((t) => (
              <div key={t.id} className="flex items-center gap-2 rounded-lg border border-gray-100 dark:border-gray-800 px-3 py-2 hover:bg-gray-50 dark:hover:bg-gray-800/30 group">
                {editId === t.id ? (
                  <div className="flex-1 flex items-center gap-1.5">
                    <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') saveEdit(); if (e.key === 'Escape') cancelEdit(); }} className="flex-1 rounded border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-2 py-0.5 text-sm outline-none focus:border-brand-500" autoFocus aria-label="Edit tag name" />
                    <button type="button" onClick={saveEdit} disabled={!editName.trim() || isSubmitting} className="w-5 h-5 rounded bg-brand-500 text-white flex items-center justify-center" aria-label="Save"><Check className="w-3 h-3" /></button>
                    <button type="button" onClick={cancelEdit} className="w-5 h-5 rounded border border-gray-200 dark:border-gray-700 text-gray-400 flex items-center justify-center" aria-label="Cancel"><X className="w-3 h-3" /></button>
                  </div>
                ) : (
                  <>
                    <Tag className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                    <span className="flex-1 text-sm text-gray-700 dark:text-gray-300 truncate">{t.name}</span>
                    <span className="text-[10px] text-gray-400 tabular-nums">{t.articleCount}</span>
                    <button type="button" onClick={() => startEdit(t)} className="w-5 h-5 rounded text-gray-300 hover:text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center" aria-label="Edit"><Edit2 className="w-3 h-3" /></button>
                    <button type="button" onClick={() => onDelete(t.id)} disabled={t.articleCount > 0} className="w-5 h-5 rounded text-gray-300 hover:text-error-500 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed" aria-label="Delete" title={t.articleCount > 0 ? 'Cannot delete: has articles' : 'Delete'}><Trash2 className="w-3 h-3" /></button>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
