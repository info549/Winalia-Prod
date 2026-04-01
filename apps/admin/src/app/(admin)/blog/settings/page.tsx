"use client";

import React from 'react';
import { useBlogTaxonomy } from '@/hooks/data/useBlogTaxonomy';
import { useBlogTaxonomyActions } from '@/hooks/actions/useBlogTaxonomyActions';
import CategoryList from '@/components/blog/settings/CategoryList';
import TagGrid from '@/components/blog/settings/TagGrid';
import { Loader2, Settings } from 'lucide-react';

export default function BlogSettingsPage() {
  const {
    categories, tags, dispatchCategories, dispatchTags, loading,
  } = useBlogTaxonomy();

  const actions = useBlogTaxonomyActions({
    categories, tags, dispatchCategories, dispatchTags,
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-brand-500" />
      </div>
    );
  }

  return (
    <div>
      {/* Page Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <Settings className="w-5 h-5 text-brand-500" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Blog Settings</h1>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400">Manage blog categories and tags</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Categories */}
        <CategoryList
          categories={categories}
          onReorder={actions.reorderCategories}
          onToggleFeatured={actions.toggleFeatured}
          onCreate={actions.createCategory}
          onEdit={actions.editCategory}
          onDelete={actions.deleteCategory}
          isSubmitting={actions.isCategorySubmitting}
        />

        {/* Tags */}
        <TagGrid
          tags={tags}
          onCreate={actions.createTag}
          onEdit={actions.editTag}
          onDelete={actions.deleteTag}
          isSubmitting={actions.isTagSubmitting}
        />
      </div>
    </div>
  );
}