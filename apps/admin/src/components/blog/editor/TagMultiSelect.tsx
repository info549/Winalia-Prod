"use client";

import React, { useCallback, useMemo, useRef, useState } from 'react';
import { X, Search, Tag, ChevronDown } from 'lucide-react';

interface TagMultiSelectProps {
  /** Currently selected tag slugs */
  selected: string[];
  /** All available tags as { slug, name } */
  options: { slug: string; name: string }[];
  onChange: (tags: string[]) => void;
  /** Allow creating new tags on the fly */
  allowCreate?: boolean;
}

export default function TagMultiSelect({
  selected, options, onChange, allowCreate = true,
}: TagMultiSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return options
      .filter((o) => !selected.includes(o.slug))
      .filter((o) => !q || o.name.toLowerCase().includes(q) || o.slug.includes(q));
  }, [options, selected, query]);

  const canCreate = allowCreate && query.trim() && !options.some(
    (o) => o.slug === query.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  ) && !selected.includes(query.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-'));

  const addTag = useCallback((slug: string) => {
    if (!selected.includes(slug)) {
      onChange([...selected, slug]);
    }
    setQuery('');
    inputRef.current?.focus();
  }, [selected, onChange]);

  const removeTag = useCallback((slug: string) => {
    onChange(selected.filter((s) => s !== slug));
  }, [selected, onChange]);

  const handleCreate = useCallback(() => {
    const slug = query.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (slug) addTag(slug);
  }, [query, addTag]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (filtered.length > 0) {
        addTag(filtered[0].slug);
      } else if (canCreate) {
        handleCreate();
      }
    }
    if (e.key === 'Backspace' && !query && selected.length > 0) {
      removeTag(selected[selected.length - 1]);
    }
    if (e.key === 'Escape') {
      setOpen(false);
    }
  }, [filtered, canCreate, query, selected, addTag, removeTag, handleCreate]);

  const getLabel = (slug: string) => options.find((o) => o.slug === slug)?.name ?? slug;

  return (
    <div className="relative">
      {/* Selected chips + input */}
      <div
        className="flex flex-wrap gap-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent px-2.5 py-2 min-h-[38px] cursor-text focus-within:border-brand-500 transition-colors"
        onClick={() => { inputRef.current?.focus(); setOpen(true); }}
      >
        {selected.map((slug) => (
          <span key={slug} className="inline-flex items-center gap-1 rounded-full bg-brand-50 dark:bg-brand-500/10 px-2 py-0.5 text-xs font-medium text-brand-700 dark:text-brand-300">
            {getLabel(slug)}
            <button type="button" onClick={(e) => { e.stopPropagation(); removeTag(slug); }} className="w-3.5 h-3.5 rounded-full inline-flex items-center justify-center hover:bg-brand-100 dark:hover:bg-brand-500/20" aria-label={`Remove ${getLabel(slug)}`}>
              <X className="w-2.5 h-2.5" />
            </button>
          </span>
        ))}
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          onKeyDown={handleKeyDown}
          placeholder={selected.length === 0 ? 'Search or add tags...' : ''}
          className="flex-1 min-w-[80px] bg-transparent text-sm text-gray-800 dark:text-gray-200 placeholder:text-gray-400 outline-none"
          aria-label="Search tags"
        />
      </div>

      {/* Dropdown */}
      {open && (filtered.length > 0 || canCreate) && (
        <div className="absolute z-30 left-0 right-0 mt-1 max-h-48 overflow-y-auto rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-lg">
          {filtered.slice(0, 20).map((opt) => (
            <button
              key={opt.slug}
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => addTag(opt.slug)}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-left text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              <Tag className="w-3 h-3 text-gray-400 flex-shrink-0" />
              <span>{opt.name}</span>
              <span className="text-[10px] text-gray-400 ml-auto">{opt.slug}</span>
            </button>
          ))}
          {canCreate && (
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={handleCreate}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-left text-brand-600 dark:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-500/10 border-t border-gray-100 dark:border-gray-800"
            >
              Create &ldquo;{query.trim()}&rdquo;
            </button>
          )}
        </div>
      )}
    </div>
  );
}
