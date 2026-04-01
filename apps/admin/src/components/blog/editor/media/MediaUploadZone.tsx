"use client";

import React, { useCallback, useState } from 'react';
import { Upload, Image, X, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

interface UploadedFile {
  id: string;
  file: File;
  preview: string;
  status: 'uploading' | 'success' | 'error';
  progress: number;
  error?: string;
}

interface MediaUploadZoneProps {
  onUpload: (files: File[]) => Promise<string[]>;
  onInsert: (urls: string[]) => void;
  accept?: string;
  maxFiles?: number;
  maxSize?: number; // in MB
}

export default function MediaUploadZone({
  onUpload,
  onInsert,
  accept = 'image/*',
  maxFiles = 10,
  maxSize = 5,
}: MediaUploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const validateFile = (file: File): string | null => {
    const maxSizeBytes = maxSize * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      return `File size exceeds ${maxSize}MB`;
    }
    return null;
  };

  const processFiles = async (files: FileList | File[]) => {
    const fileArray = Array.from(files).slice(0, maxFiles);
    const newFiles: UploadedFile[] = fileArray.map((file) => ({
      id: `${Date.now()}-${Math.random()}`,
      file,
      preview: URL.createObjectURL(file),
      status: 'uploading' as const,
      progress: 0,
    }));

    // Validate files
    const validatedFiles = newFiles.map((uploadFile) => {
      const error = validateFile(uploadFile.file);
      if (error) {
        return { ...uploadFile, status: 'error' as const, error, progress: 100 };
      }
      return uploadFile;
    });

    setUploadedFiles((prev) => [...prev, ...validatedFiles]);
    setIsUploading(true);

    // Upload valid files
    const validFiles = validatedFiles.filter((f) => f.status === 'uploading');
    if (validFiles.length > 0) {
      try {
        // Simulate progress
        validFiles.forEach((uploadFile) => {
          const interval = setInterval(() => {
            setUploadedFiles((prev) =>
              prev.map((f) =>
                f.id === uploadFile.id && f.progress < 90
                  ? { ...f, progress: f.progress + 10 }
                  : f
              )
            );
          }, 200);

          setTimeout(() => clearInterval(interval), 2000);
        });

        const urls = await onUpload(validFiles.map((f) => f.file));

        // Update status to success
        setUploadedFiles((prev) =>
          prev.map((f) => {
            const index = validFiles.findIndex((vf) => vf.id === f.id);
            if (index !== -1) {
              return { ...f, status: 'success' as const, progress: 100 };
            }
            return f;
          })
        );
      } catch (error) {
        setUploadedFiles((prev) =>
          prev.map((f) =>
            validFiles.find((vf) => vf.id === f.id)
              ? { ...f, status: 'error' as const, error: 'Upload failed', progress: 100 }
              : f
          )
        );
      }
    }

    setIsUploading(false);
  };

  const handleDrop = useCallback(
    async (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      const files = e.dataTransfer.files;
      if (files.length > 0) {
        await processFiles(files);
      }
    },
    [maxFiles, maxSize, onUpload]
  );

  const handleFileSelect = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (files && files.length > 0) {
        await processFiles(files);
      }
      e.target.value = ''; // Reset input
    },
    [maxFiles, maxSize, onUpload]
  );

  const handleRemove = (id: string) => {
    setUploadedFiles((prev) => {
      const file = prev.find((f) => f.id === id);
      if (file) {
        URL.revokeObjectURL(file.preview);
      }
      return prev.filter((f) => f.id !== id);
    });
  };

  const handleInsertAll = () => {
    const successFiles = uploadedFiles.filter((f) => f.status === 'success');
    if (successFiles.length > 0) {
      onInsert(successFiles.map((f) => f.preview));
      setUploadedFiles([]);
    }
  };

  const successCount = uploadedFiles.filter((f) => f.status === 'success').length;

  return (
    <div className="space-y-4">
      {/* Drop Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-xl p-8 transition-all ${
          isDragging
            ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20'
            : 'border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-600'
        }`}
      >
        <input
          type="file"
          id="file-upload"
          accept={accept}
          multiple
          onChange={handleFileSelect}
          className="sr-only"
        />

        <label
          htmlFor="file-upload"
          className="flex flex-col items-center justify-center cursor-pointer"
        >
          <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
            <Upload className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">
            Drop images here or click to upload
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            PNG, JPG, GIF up to {maxSize}MB (max {maxFiles} files)
          </p>
        </label>
      </div>

      {/* Uploaded Files Grid */}
      {uploadedFiles.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-gray-900 dark:text-white">
              Uploaded Files ({uploadedFiles.length})
            </h4>
            {successCount > 0 && (
              <button
                onClick={handleInsertAll}
                disabled={isUploading}
                className="px-3 py-1.5 text-sm font-medium text-white bg-brand-600 hover:bg-brand-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Insert All ({successCount})
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {uploadedFiles.map((file) => (
              <div
                key={file.id}
                className="relative group rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden bg-gray-50 dark:bg-gray-800"
              >
                {/* Image Preview */}
                <div className="aspect-square relative">
                  <img
                    src={file.preview}
                    alt={file.file.name}
                    className="w-full h-full object-cover"
                  />

                  {/* Status Overlay */}
                  {file.status === 'uploading' && (
                    <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center">
                      <Loader2 className="w-6 h-6 text-white animate-spin mb-2" />
                      <div className="w-3/4 h-1 bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-brand-500 transition-all duration-300"
                          style={{ width: `${file.progress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {file.status === 'success' && (
                    <div className="absolute top-2 right-2">
                      <CheckCircle2 className="w-5 h-5 text-success-500 bg-white dark:bg-gray-900 rounded-full" />
                    </div>
                  )}

                  {file.status === 'error' && (
                    <div className="absolute inset-0 bg-error-500/20 flex items-center justify-center">
                      <AlertCircle className="w-6 h-6 text-error-500" />
                    </div>
                  )}

                  {/* Remove Button */}
                  <button
                    onClick={() => handleRemove(file.id)}
                    className="absolute top-2 left-2 p-1 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* File Info */}
                <div className="p-2">
                  <p className="text-xs text-gray-600 dark:text-gray-400 truncate">
                    {file.file.name}
                  </p>
                  {file.error && (
                    <p className="text-xs text-error-600 dark:text-error-400 mt-1">
                      {file.error}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
