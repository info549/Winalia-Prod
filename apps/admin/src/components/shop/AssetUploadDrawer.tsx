'use client';

import React, { useState, useCallback, useRef } from 'react';
import { Upload, X, CheckCircle, AlertCircle, Image as ImageIcon } from 'lucide-react';
import { DrawerShell } from '@/components/common/DrawerShell';
import type { ShopAsset } from '@/types';

interface UploadQueueItem {
  id: string;
  fileName: string;
  status: 'pending' | 'uploading' | 'done' | 'error';
  progress: number;
  error?: string;
  asset?: ShopAsset;
}

interface AssetUploadDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  productId: string;
  productTitle: string;
  onUploadComplete: (assets: ShopAsset[]) => void;
}

export function AssetUploadDrawer({
  isOpen,
  onClose,
  productId,
  productTitle,
  onUploadComplete,
}: AssetUploadDrawerProps) {
  const [queue, setQueue] = useState<UploadQueueItem[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const simulateUpload = useCallback((item: UploadQueueItem) => {
    // Simulate upload progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 30 + 10;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        const asset: ShopAsset = {
          id: `asset-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          productId,
          url: '/images/placeholder.png',
          alt: item.fileName.replace(/\.[^.]+$/, ''),
          isPrimary: false,
          uploadedAt: new Date().toISOString(),
        };
        setQueue(prev =>
          prev.map(q =>
            q.id === item.id ? { ...q, status: 'done', progress: 100, asset } : q
          )
        );
      } else {
        setQueue(prev =>
          prev.map(q =>
            q.id === item.id ? { ...q, status: 'uploading', progress: Math.min(progress, 99) } : q
          )
        );
      }
    }, 200);
  }, [productId]);

  const addFiles = useCallback((files: FileList | File[]) => {
    const newItems: UploadQueueItem[] = Array.from(files).map(file => ({
      id: `upload-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      fileName: file.name,
      status: 'pending' as const,
      progress: 0,
    }));
    setQueue(prev => [...prev, ...newItems]);
    // Start uploading each
    newItems.forEach(item => simulateUpload(item));
  }, [simulateUpload]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files.length > 0) {
      addFiles(e.dataTransfer.files);
    }
  }, [addFiles]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragOver(false);
  }, []);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      addFiles(e.target.files);
      e.target.value = '';
    }
  }, [addFiles]);

  const removeItem = useCallback((id: string) => {
    setQueue(prev => prev.filter(q => q.id !== id));
  }, []);

  const handleApply = useCallback(() => {
    const completedAssets = queue
      .filter(q => q.status === 'done' && q.asset)
      .map(q => q.asset!);
    onUploadComplete(completedAssets);
    setQueue([]);
    onClose();
  }, [queue, onUploadComplete, onClose]);

  const completedCount = queue.filter(q => q.status === 'done').length;
  const hasErrors = queue.some(q => q.status === 'error');
  const allDone = queue.length > 0 && queue.every(q => q.status === 'done' || q.status === 'error');

  return (
    <DrawerShell
      isOpen={isOpen}
      onClose={onClose}
      title={`Upload Assets — ${productTitle}`}
      footer={
        <div className="flex items-center gap-2 w-full">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 text-sm font-medium rounded-lg border border-border-color text-text-color-secondary hover:bg-surface-hover transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleApply}
            disabled={completedCount === 0}
            className="flex-1 px-4 py-2.5 text-sm font-medium rounded-lg bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Add {completedCount} Asset{completedCount !== 1 ? 's' : ''}
          </button>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Drop zone */}
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => fileInputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click(); }}
          aria-label="Drop files here or click to browse"
          className={`flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-8 cursor-pointer transition-colors ${
            isDragOver
              ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/10'
              : 'border-border-color hover:border-brand-400 bg-surface-alt hover:bg-surface-hover'
          }`}
        >
          <Upload className={`w-8 h-8 ${isDragOver ? 'text-brand-500' : 'text-text-color-muted'}`} />
          <div className="text-center">
            <p className="text-sm font-medium text-text-color">
              {isDragOver ? 'Drop files here' : 'Drag & drop files here'}
            </p>
            <p className="text-xs text-text-color-muted mt-1">or click to browse · PNG, JPG, WebP</p>
          </div>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          multiple
          onChange={handleFileInput}
          className="hidden"
          aria-hidden="true"
        />

        {/* Queue list */}
        {queue.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-text-color-secondary">
                {completedCount} of {queue.length} uploaded
              </p>
              {allDone && !hasErrors && (
                <span className="text-xs text-success-600 dark:text-success-400 font-medium">All done!</span>
              )}
            </div>
            <div className="space-y-1.5 max-h-64 overflow-y-auto">
              {queue.map(item => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 rounded-lg border border-border-color bg-surface p-2.5"
                >
                  <div className="w-8 h-8 rounded bg-surface-alt flex items-center justify-center flex-shrink-0">
                    {item.status === 'done' ? (
                      <CheckCircle className="w-4 h-4 text-success-500" />
                    ) : item.status === 'error' ? (
                      <AlertCircle className="w-4 h-4 text-error-500" />
                    ) : (
                      <ImageIcon className="w-4 h-4 text-text-color-muted" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-text-color truncate">{item.fileName}</p>
                    {(item.status === 'pending' || item.status === 'uploading') && (
                      <div className="mt-1 h-1 w-full rounded-full bg-surface-hover overflow-hidden">
                        <div
                          className="h-full rounded-full bg-brand-500 transition-all duration-300"
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                    )}
                    {item.status === 'error' && (
                      <p className="text-[10px] text-error-500 mt-0.5">{item.error || 'Upload failed'}</p>
                    )}
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="w-6 h-6 rounded flex items-center justify-center text-text-color-muted hover:text-error-500 hover:bg-error-50 dark:hover:bg-error-900/20 transition-colors flex-shrink-0"
                    aria-label={`Remove ${item.fileName}`}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </DrawerShell>
  );
}
