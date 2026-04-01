"use client";

import React from 'react';
import { FolderOpen, Star } from 'lucide-react';
import type { BlogCategory } from '@/types';

interface CategoryOption {
  slug: BlogCategory;
  name: string;
  featured: boolean;
}

interface CategorySelectProps {
  value: BlogCategory;
  options: CategoryOption[];
  onChange: (slug: BlogCategory) => void;
}

export default function CategorySelect({ value, options, onChange }: CategorySelectProps) {
  return (
    <div className="space-y-1.5">
      {options.map((opt) => (
        <button
          key={opt.slug}
          type="button"
          onClick={() => onChange(opt.slug)}
          className={`w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-left transition-colors ${
            value === opt.slug
              ? 'bg-brand-50 dark:bg-brand-500/10 text-brand-700 dark:text-brand-300 ring-1 ring-brand-200 dark:ring-brand-500/30'
              : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800/50'
          }`}
        >
          <FolderOpen className={`w-3.5 h-3.5 flex-shrink-0 ${value === opt.slug ? 'text-brand-500' : 'text-gray-400'}`} />
          <span className="flex-1">{opt.name}</span>
          {opt.featured && (
            <Star className="w-3 h-3 text-warning-400 fill-warning-400 flex-shrink-0" />
          )}
        </button>
      ))}
    </div>
  );
}
