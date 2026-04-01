"use client";

import React from 'react';
import { Plus, Minus, Equal } from 'lucide-react';
import type { DiffLine } from '@/hooks/data/useArticleVersions';
import type { ArticleVersion } from '@/types';

interface DiffViewProps {
  oldV: ArticleVersion;
  newV: ArticleVersion;
  lines: DiffLine[];
  metaChanges: { field: string; old: string; new: string }[];
  onBack: () => void;
}

export default function DiffView({ oldV, newV, lines, metaChanges, onBack }: DiffViewProps) {
  const added = lines.filter((l) => l.type === 'added').length;
  const removed = lines.filter((l) => l.type === 'removed').length;
  const unchanged = lines.filter((l) => l.type === 'unchanged').length;

  return (
    <div className="px-6 py-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3 text-xs">
          <span className="inline-flex items-center gap-1 text-error-600 dark:text-error-400"><Minus className="w-3 h-3" />{removed} removed</span>
          <span className="inline-flex items-center gap-1 text-success-600 dark:text-success-400"><Plus className="w-3 h-3" />{added} added</span>
          <span className="inline-flex items-center gap-1 text-gray-400"><Equal className="w-3 h-3" />{unchanged}</span>
        </div>
        <button onClick={onBack} className="text-xs font-medium text-brand-600 dark:text-brand-400">← Back</button>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="rounded-lg border border-error-200 dark:border-error-500/30 bg-error-50/50 dark:bg-error-500/5 p-3">
          <p className="text-[10px] font-medium text-error-600 dark:text-error-400 uppercase tracking-wider mb-1">Older</p>
          <p className="text-xs font-medium text-gray-900 dark:text-white truncate">{oldV.meta.title}</p>
          <p className="text-[10px] text-gray-500">{new Date(oldV.createdAt).toLocaleString()}</p>
        </div>
        <div className="rounded-lg border border-success-200 dark:border-success-500/30 bg-success-50/50 dark:bg-success-500/5 p-3">
          <p className="text-[10px] font-medium text-success-600 dark:text-success-400 uppercase tracking-wider mb-1">Newer</p>
          <p className="text-xs font-medium text-gray-900 dark:text-white truncate">{newV.meta.title}</p>
          <p className="text-[10px] text-gray-500">{new Date(newV.createdAt).toLocaleString()}</p>
        </div>
      </div>

      {metaChanges.length > 0 && (
        <div className="mb-4 rounded-lg border border-gray-200 dark:border-gray-800 overflow-hidden">
          <div className="px-3 py-2 bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-800">
            <p className="text-xs font-semibold text-gray-700 dark:text-gray-300">Metadata Changes</p>
          </div>
          <div className="divide-y divide-gray-100 dark:divide-gray-800">
            {metaChanges.map((c) => (
              <div key={c.field} className="px-3 py-2">
                <p className="text-[10px] font-medium text-gray-500 uppercase tracking-wider mb-1">{c.field}</p>
                <p className="text-xs text-error-600 dark:text-error-400 line-through">{c.old || '(empty)'}</p>
                <p className="text-xs text-success-600 dark:text-success-400">{c.new || '(empty)'}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="rounded-lg border border-gray-200 dark:border-gray-800 overflow-hidden">
        <div className="px-3 py-2 bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-800">
          <p className="text-xs font-semibold text-gray-700 dark:text-gray-300">Content Diff</p>
        </div>
        <div className="font-mono text-xs leading-relaxed max-h-[50vh] overflow-y-auto">
          {lines.map((line, i) => (
            <div key={i} className={`px-3 py-0.5 flex gap-2 ${line.type === 'added' ? 'bg-success-50 dark:bg-success-500/10 text-success-800 dark:text-success-300' : line.type === 'removed' ? 'bg-error-50 dark:bg-error-500/10 text-error-800 dark:text-error-300' : 'text-gray-600 dark:text-gray-400'}`}>
              <span className="w-4 flex-shrink-0 text-right text-gray-400 select-none">{line.type === 'added' ? '+' : line.type === 'removed' ? '-' : ' '}</span>
              <span className="whitespace-pre-wrap break-all">{line.text || '\u00A0'}</span>
            </div>
          ))}
          {lines.length === 0 && <div className="px-3 py-4 text-center text-gray-400">No content differences.</div>}
        </div>
      </div>
    </div>
  );
}
