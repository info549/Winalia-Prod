"use client";

import React, { useRef, useState, useMemo } from 'react';
import { X, History, RotateCcw, GitCompare, Clock, Save, Bookmark, ChevronDown, ChevronUp } from 'lucide-react';
import { useModalFocusTrap, useEscapeKey } from '@/hooks/ui';
import DiffView from './DiffView';
import { sanitizeHTML } from '@/lib/sanitize';
import type { ArticleVersion } from '@/types';
import type { DiffLine } from '@/hooks/data/useArticleVersions';

interface VersionsDrawerProps {
  versions: ArticleVersion[];
  onClose: () => void;
  onRestore: (version: ArticleVersion) => void;
  diffVersions: (oldId: string, newId: string) => DiffLine[];
  diffMeta: (oldId: string, newId: string) => { field: string; old: string; new: string }[];
}

const srcCfg: Record<ArticleVersion['source'], { label: string; icon: typeof Clock; color: string }> = {
  autosave: { label: 'Autosave', icon: Clock, color: 'text-gray-400 bg-gray-100 dark:bg-gray-800' },
  manual: { label: 'Manual', icon: Save, color: 'text-brand-500 bg-brand-50 dark:bg-brand-500/10' },
  checkpoint: { label: 'Checkpoint', icon: Bookmark, color: 'text-success-500 bg-success-50 dark:bg-success-500/10' },
};

export default function VersionsDrawer({ versions, onClose, onRestore, diffVersions, diffMeta }: VersionsDrawerProps) {
  const ref = useRef<HTMLDivElement>(null);
  useModalFocusTrap(ref, true);
  useEscapeKey(true, onClose);

  const [view, setView] = useState<'list' | 'diff'>('list');
  const [sel, setSel] = useState<string[]>([]);
  const [exp, setExp] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const toggleSel = (id: string) => setSel((p) =>
    p.includes(id) ? p.filter((x) => x !== id) : p.length >= 2 ? [p[1], id] : [...p, id],
  );

  const diff = useMemo(() => {
    if (sel.length !== 2) return null;
    const a = versions.find((v) => v.id === sel[0]);
    const b = versions.find((v) => v.id === sel[1]);
    if (!a || !b) return null;
    const [oId, nId] = new Date(a.createdAt) < new Date(b.createdAt) ? [a.id, b.id] : [b.id, a.id];
    return {
      oldV: versions.find((v) => v.id === oId)!,
      newV: versions.find((v) => v.id === nId)!,
      lines: diffVersions(oId, nId),
      meta: diffMeta(oId, nId),
    };
  }, [sel, versions, diffVersions, diffMeta]);

  const doRestore = (v: ArticleVersion) => { onRestore(v); onClose(); };

  return (
    <div className="fixed inset-0 z-[9998] flex justify-end">
      <div className="absolute inset-0 bg-black/30 dark:bg-black/50" onClick={onClose} />
      <div ref={ref} role="dialog" aria-labelledby="ver-title" className="relative w-full max-w-2xl bg-white dark:bg-gray-900 shadow-theme-xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex-shrink-0 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center justify-between gap-3 px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-500/20 text-brand-500"><History className="w-4 h-4" /></div>
              <div>
                <h2 id="ver-title" className="text-lg font-semibold text-gray-900 dark:text-white">Revision History</h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">{versions.length} version{versions.length !== 1 ? 's' : ''}</p>
              </div>
            </div>
            <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800" aria-label="Close"><X className="w-4 h-4" /></button>
          </div>
          <div className="flex items-center justify-between px-6 pb-3">
            <div className="flex gap-1 rounded-lg bg-gray-100 dark:bg-gray-800 p-0.5">
              <button onClick={() => setView('list')} className={`px-3 py-1.5 rounded-md text-xs font-medium ${view === 'list' ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm' : 'text-gray-500'}`}>List</button>
              <button onClick={() => sel.length === 2 && setView('diff')} disabled={sel.length !== 2} className={`px-3 py-1.5 rounded-md text-xs font-medium disabled:opacity-40 ${view === 'diff' ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm' : 'text-gray-500'}`}><span className="inline-flex items-center gap-1"><GitCompare className="w-3 h-3" />Diff</span></button>
            </div>
            {sel.length === 1 && <p className="text-xs text-gray-400">Select one more to compare</p>}
            {sel.length === 2 && view === 'list' && <button onClick={() => setView('diff')} className="text-xs font-medium text-brand-600 dark:text-brand-400">View diff →</button>}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto">
          {view === 'diff' && diff ? (
            <DiffView oldV={diff.oldV} newV={diff.newV} lines={diff.lines} metaChanges={diff.meta} onBack={() => setView('list')} />
          ) : view === 'diff' ? (
            <div className="px-6 py-12 text-center text-sm text-gray-400">Select two versions to compare.</div>
          ) : versions.length === 0 ? (
            <div className="px-6 py-12 text-center"><History className="w-10 h-10 text-gray-300 dark:text-gray-600 mx-auto mb-3" /><p className="text-sm text-gray-500">No versions yet.</p></div>
          ) : (
            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              {versions.map((v, idx) => {
                const c = srcCfg[v.source]; const I = c.icon; const isSel = sel.includes(v.id); const isExp = exp === v.id; const latest = idx === 0;
                return (
                  <div key={v.id} className={isSel ? 'bg-brand-50/50 dark:bg-brand-500/5' : ''}>
                    <div className="flex items-center gap-3 px-6 py-3">
                      <button onClick={() => toggleSel(v.id)} className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 ${isSel ? 'border-brand-500 bg-brand-500 text-white' : 'border-gray-300 dark:border-gray-600 hover:border-brand-400'}`} aria-label={isSel ? 'Deselect' : 'Select'}>{isSel && <span className="text-[10px] font-bold">{sel.indexOf(v.id) + 1}</span>}</button>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${c.color}`}><I className="w-2.5 h-2.5" />{c.label}</span>
                          {latest && <span className="rounded-full bg-success-100 dark:bg-success-500/20 px-2 py-0.5 text-[10px] font-medium text-success-700 dark:text-success-400">Latest</span>}
                          <span className="text-xs text-gray-500">{new Date(v.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white mt-0.5 truncate">{v.meta.title}</p>
                        <p className="text-xs text-gray-500">by {v.editorName}</p>
                      </div>
                      <div className="flex items-center gap-1 flex-shrink-0">
                        <button onClick={() => setExp(isExp ? null : v.id)} className="w-7 h-7 rounded-lg inline-flex items-center justify-center text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800" aria-label={isExp ? 'Collapse' : 'Expand'}>{isExp ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}</button>
                        {!latest && (confirmId === v.id ? (
                          <div className="flex items-center gap-1">
                            <button onClick={() => doRestore(v)} className="px-2 py-1 rounded-lg bg-warning-500 text-white text-[10px] font-medium hover:bg-warning-600">Confirm</button>
                            <button onClick={() => setConfirmId(null)} className="px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 text-[10px] text-gray-500">Cancel</button>
                          </div>
                        ) : (
                          <button onClick={() => setConfirmId(v.id)} className="w-7 h-7 rounded-lg inline-flex items-center justify-center text-warning-500 hover:bg-warning-50 dark:hover:bg-warning-500/10" aria-label="Restore" title="Restore this version"><RotateCcw className="w-3.5 h-3.5" /></button>
                        ))}
                      </div>
                    </div>
                    {isExp && (
                      <div className="px-6 pb-4 pl-14">
                        <div className="rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/30 p-4 space-y-2">
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div><span className="text-gray-400">Slug:</span> <span className="text-gray-700 dark:text-gray-300 font-mono">{v.meta.slug}</span></div>
                            <div><span className="text-gray-400">Category:</span> <span className="text-gray-700 dark:text-gray-300">{v.meta.category}</span></div>
                            <div className="col-span-2"><span className="text-gray-400">Tags:</span> <span className="text-gray-700 dark:text-gray-300">{v.meta.tags.join(', ') || '—'}</span></div>
                          </div>
                          <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                            <p className="text-xs text-gray-400 mb-1">Excerpt:</p>
                            <p className="text-xs text-gray-600 dark:text-gray-400 italic">{v.meta.excerpt || '—'}</p>
                          </div>
                          <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                            <p className="text-xs text-gray-400 mb-1">Content preview:</p>
                            <div className="text-xs text-gray-600 dark:text-gray-400 line-clamp-4" dangerouslySetInnerHTML={{ __html: sanitizeHTML(v.content) }} />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
