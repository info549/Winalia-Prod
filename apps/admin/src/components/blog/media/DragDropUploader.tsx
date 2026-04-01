"use client";

import React, { useState, useRef, useCallback } from 'react';
import { Upload, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { ALLOWED_MEDIA_TYPES, MAX_MEDIA_SIZE } from '@/types';
import type { MediaAsset } from '@/types';

interface DragDropUploaderProps {
  onUpload: (files: File[]) => Promise<MediaAsset[]>;
  isUploading?: boolean;
}

type UploadStatus = 'idle' | 'dragging' | 'uploading' | 'success' | 'error';

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function DragDropUploader({ onUpload, isUploading = false }: DragDropUploaderProps) {
  const [status, setStatus] = useState<UploadStatus>('idle');
  const [progress, setProgress] = useState(0);
  const [uploadedCount, setUploadedCount] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const acceptStr = ALLOWED_MEDIA_TYPES.join(',');

  const handleFiles = useCallback(
    async (files: FileList | File[]) => {
      const fileArray = Array.from(files);
      if (fileArray.length === 0) return;

      setStatus('uploading');
      setProgress(0);
      setUploadedCount(0);

      // Simulate progress
      const interval = setInterval(() => {
        setProgress((p) => Math.min(p + 15, 90));
      }, 200);

      const results = await onUpload(fileArray);

      clearInterval(interval);
      setProgress(100);
      setUploadedCount(results.length);
      setStatus(results.length > 0 ? 'success' : 'error');

      // Reset after 2s
      setTimeout(() => {
        setStatus('idle');
        setProgress(0);
        setUploadedCount(0);
      }, 2000);
    },
    [onUpload],
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setStatus('dragging');
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setStatus('idle');
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setStatus('idle');
      if (e.dataTransfer.files.length > 0) {
        handleFiles(e.dataTransfer.files);
      }
    },
    [handleFiles],
  );

  const handleClick = () => inputRef.current?.click();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files);
      e.target.value = '';
    }
  };

  const isActive = status === 'uploading' || isUploading;

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={isActive ? undefined : handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && !isActive) {
          e.preventDefault();
          handleClick();
        }
      }}
      aria-label="Upload images by clicking or dragging files here"
      className={`relative rounded-xl border-2 border-dashed transition-all cursor-pointer ${
        status === 'dragging'
          ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/10'
          : status === 'uploading'
          ? 'border-brand-400 bg-brand-50/50 dark:bg-brand-500/5 cursor-wait'
          : status === 'success'
          ? 'border-success-400 bg-success-50 dark:bg-success-500/10'
          : status === 'error'
          ? 'border-error-400 bg-error-50 dark:bg-error-500/10'
          : 'border-gray-200 dark:border-gray-700 hover:border-brand-400 hover:bg-gray-50 dark:hover:bg-gray-800/50'
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept={acceptStr}
        multiple
        onChange={handleInputChange}
        className="sr-only"
        aria-hidden="true"
      />

      <div className="flex flex-col items-center justify-center py-6 px-4 text-center">
        {status === 'uploading' ? (
          <>
            <Loader2 className="w-8 h-8 text-brand-500 animate-spin mb-2" />
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Uploading...</p>
            <div className="w-48 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full mt-2 overflow-hidden">
              <div
                className="h-full bg-brand-500 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </>
        ) : status === 'success' ? (
          <>
            <CheckCircle className="w-8 h-8 text-success-500 mb-2" />
            <p className="text-sm font-medium text-success-700 dark:text-success-400">
              {uploadedCount} file{uploadedCount !== 1 ? 's' : ''} uploaded!
            </p>
          </>
        ) : status === 'error' ? (
          <>
            <AlertCircle className="w-8 h-8 text-error-500 mb-2" />
            <p className="text-sm font-medium text-error-700 dark:text-error-400">Upload failed</p>
          </>
        ) : (
          <>
            <Upload className={`w-8 h-8 mb-2 ${status === 'dragging' ? 'text-brand-500' : 'text-gray-400 dark:text-gray-500'}`} />
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {status === 'dragging' ? 'Drop files here' : 'Click or drag images to upload'}
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
              JPEG, PNG, GIF, WebP, SVG &middot; Max {formatBytes(MAX_MEDIA_SIZE)}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
