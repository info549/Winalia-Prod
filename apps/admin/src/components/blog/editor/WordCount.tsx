"use client";

import React, { useMemo } from 'react';
import { Clock, FileText, Save } from 'lucide-react';

interface WordCountProps {
  content: string;
  isDirty: boolean;
  lastSavedAt: Date | null;
}

const WORDS_PER_MINUTE = 200;

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, ' ').replace(/&\w+;/g, ' ');
}

export default function WordCount({ content, isDirty, lastSavedAt }: WordCountProps) {
  const stats = useMemo(() => {
    const text = stripHtml(content).trim();
    if (!text) return { words: 0, chars: 0, readTime: '0 min' };

    const words = text.split(/\s+/).filter(Boolean).length;
    const chars = text.replace(/\s/g, '').length;
    const minutes = Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
    const readTime = minutes === 1 ? '1 min' : `${minutes} min`;

    return { words, chars, readTime };
  }, [content]);

  const savedLabel = useMemo(() => {
    if (!lastSavedAt) return null;
    const now = new Date();
    const diffSec = Math.floor((now.getTime() - lastSavedAt.getTime()) / 1000);
    if (diffSec < 5) return 'Just saved';
    if (diffSec < 60) return `Saved ${diffSec}s ago`;
    const diffMin = Math.floor(diffSec / 60);
    return `Saved ${diffMin}m ago`;
  }, [lastSavedAt]);

  return (
    <div className="flex items-center gap-4 px-4 py-2 border-t border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50 text-xs text-gray-500 dark:text-gray-400">
      <span className="inline-flex items-center gap-1">
        <FileText className="w-3 h-3" />
        {stats.words.toLocaleString()} words
      </span>
      <span>{stats.chars.toLocaleString()} chars</span>
      <span className="inline-flex items-center gap-1">
        <Clock className="w-3 h-3" />
        {stats.readTime} read
      </span>

      <span className="flex-1" />

      {/* Autosave status */}
      <span className="inline-flex items-center gap-1">
        <Save className="w-3 h-3" />
        {isDirty ? (
          <span className="text-warning-500">Unsaved changes</span>
        ) : savedLabel ? (
          <span className="text-success-500 dark:text-success-400">{savedLabel}</span>
        ) : (
          <span>Not saved yet</span>
        )}
      </span>
    </div>
  );
}
