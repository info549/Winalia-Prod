"use client";

import React, { useState, useRef, useCallback } from 'react';
import { X, Search, Trash2, Check, Image as ImageIcon, ChevronLeft, ChevronRight, SortAsc } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useModalFocusTrap, useEscapeKey } from '@/hooks/ui';
import { useMediaLibrary } from '@/hooks/data/useMediaLibrary';
import { useMediaActions } from '@/hooks/actions/useMediaActions';
import DragDropUploader from './DragDropUploader';
import type { MediaAsset } from '@/types';
import type { MediaTab, MediaSortKey } from '@/hooks/data/useMediaLibrary';

interface MediaLibraryModalProps {
  onClose: () => void;
  /** Called when user selects an asset for insertion. */
  onSelect: (url: string, alt: string) => void;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function MediaLibraryModal({ onClose, onSelect }: MediaLibraryModalProps) {
  const { user } = useAuth();
  const modalRef = useRef<HTMLDivElement>(null);
  useModalFocusTrap(modalRef, true);
  useEscapeKey(true, onClose);

  const [tab, setTab] = useState<MediaTab>('my');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<MediaSortKey>('newest');
  const [selectedAsset, setSelectedAsset] = useState<MediaAsset | null>(null);

  const {
    assets,
    paginatedAssets,
    dispatch,
    loading,
    page,
    setPage,
    totalPages,
  } = useMediaLibrary({
    currentUserId: user?.id ?? '',
    searchQuery,
    sortBy,
    tab,
  });

  const {
    upload,
    uploadMultiple,
    deleteAsset,
    reuse,
    isSubmitting,
  } = useMediaActions({
    assets,
    dispatch,
    currentUserId: user?.id ?? '',
    currentUserName: user?.name ?? '',
  });

  const handleSelect = useCallback(() => {
    if (!selectedAsset) return;
    const info = reuse(selectedAsset.id);
    if (info) {
      onSelect(info.url, info.alt);
      onClose();
    }
  }, [selectedAsset, reuse, onSelect, onClose]);

  const handleDelete = useCallback(
    async (assetId: string) => {
      await deleteAsset(assetId);
      if (selectedAsset?.id === assetId) setSelectedAsset(null);
    },
    [deleteAsset, selectedAsset],
  );

  const handleUpload = useCallback(
    async (files: File[]) => {
      return uploadMultiple(files);
    },
    [uploadMultiple],
  );

  const isAdmin = user?.role === 'admin' || user?.role === 'management';

  return (
    <div className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/50 dark:bg-black/70 p-4" onClick={onClose}>
      <div
        ref={modalRef}
        role="dialog"
        aria-labelledby="media-lib-title"
        className="w-full max-w-4xl max-h-[85vh] rounded-2xl bg-white dark:bg-gray-900 shadow-theme-xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-800 flex-shrink-0">
          <div>
            <h2 id="media-lib-title" className="text-lg font-semibold text-gray-900 dark:text-white">
              Media Library
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
              Upload, browse, and insert images into your article
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
            aria-label="Close media library"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Uploader */}
        <div className="px-6 pt-4 flex-shrink-0">
          <DragDropUploader onUpload={handleUpload} isUploading={isSubmitting} />
        </div>

        {/* Tabs + Filters */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center px-6 pt-4 flex-shrink-0">
          {/* Tabs */}
          <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-0.5">
            <button
              onClick={() => setTab('my')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                tab === 'my'
                  ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
            >
              My Uploads
            </button>
            {isAdmin && (
              <button
                onClick={() => setTab('all')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  tab === 'all'
                    ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                All Assets
              </button>
            )}
          </div>

          {/* Search */}
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 dark:text-gray-500" />
            <input
              type="text"
              placeholder="Search files..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-8 pl-9 pr-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent text-xs outline-none focus:border-brand-500 text-gray-900 dark:text-white"
            />
          </div>

          {/* Sort */}
          <div className="flex items-center gap-1">
            <SortAsc className="w-3.5 h-3.5 text-gray-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as MediaSortKey)}
              className="h-8 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-2 text-xs outline-none focus:border-brand-500 text-gray-700 dark:text-gray-300"
            >
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
              <option value="name">Name</option>
              <option value="size">Size</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : paginatedAssets.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-gray-400 dark:text-gray-500">
              <ImageIcon className="w-12 h-12 mb-3" />
              <p className="text-sm font-medium">No images found</p>
              <p className="text-xs mt-1">Upload images or adjust your search</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {paginatedAssets.map((asset) => {
                const isSelected = selectedAsset?.id === asset.id;
                const isOwn = asset.ownerId === user?.id;

                return (
                  <button
                    key={asset.id}
                    type="button"
                    onClick={() => setSelectedAsset(isSelected ? null : asset)}
                    onDoubleClick={() => {
                      setSelectedAsset(asset);
                      const info = reuse(asset.id);
                      if (info) { onSelect(info.url, info.alt); onClose(); }
                    }}
                    className={`group relative rounded-xl overflow-hidden border-2 transition-all text-left focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 ${
                      isSelected
                        ? 'border-brand-500 ring-2 ring-brand-500/30'
                        : 'border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700'
                    }`}
                    aria-label={`${asset.filename}${isSelected ? ' (selected)' : ''}`}
                    aria-pressed={isSelected}
                  >
                    {/* Thumbnail */}
                    <div className="aspect-square bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden">
                      {asset.type === 'image/svg+xml' ? (
                        <ImageIcon className="w-10 h-10 text-gray-300 dark:text-gray-600" />
                      ) : (
                        <img
                          src={asset.url}
                          alt={asset.alt ?? asset.filename}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      )}
                    </div>

                    {/* Info */}
                    <div className="px-2 py-1.5">
                      <p className="text-xs font-medium text-gray-800 dark:text-gray-200 truncate">{asset.filename}</p>
                      <p className="text-[10px] text-gray-400 dark:text-gray-500">
                        {formatBytes(asset.size)}
                        {asset.width && asset.height ? ` · ${asset.width}×${asset.height}` : ''}
                      </p>
                      {tab === 'all' && (
                        <p className="text-[10px] text-gray-400 dark:text-gray-500 truncate">{asset.ownerName}</p>
                      )}
                    </div>

                    {/* Selected check */}
                    {isSelected && (
                      <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-brand-500 flex items-center justify-center">
                        <Check className="w-3.5 h-3.5 text-white" />
                      </div>
                    )}

                    {/* Delete button (own assets only) */}
                    {isOwn && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(asset.id);
                        }}
                        className="absolute top-2 left-2 w-6 h-6 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-error-500"
                        aria-label={`Delete ${asset.filename}`}
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer: pagination + insert */}
        <div className="flex items-center justify-between px-6 py-3 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 flex-shrink-0">
          {/* Pagination */}
          <div className="flex items-center gap-2">
            {totalPages > 1 && (
              <>
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                  className="w-7 h-7 rounded-lg border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 disabled:opacity-40 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {page} / {totalPages}
                </span>
                <button
                  onClick={() => setPage(Math.min(totalPages, page + 1))}
                  disabled={page === totalPages}
                  className="w-7 h-7 rounded-lg border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 disabled:opacity-40 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  aria-label="Next page"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSelect}
              disabled={!selectedAsset}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand-500 text-sm font-medium text-white hover:bg-brand-600 disabled:opacity-50 transition-colors"
            >
              <Check className="w-4 h-4" />
              Insert Image
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
