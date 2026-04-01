import { useCallback } from 'react';
import { useOptimisticAction } from './useOptimisticAction';
import { useToast } from '@/lib/toast';
import { ALLOWED_MEDIA_TYPES, MAX_MEDIA_SIZE } from '@/types';
import type { MediaAsset, MediaAssetType } from '@/types';
import type { MediaAction } from '../data/useMediaLibrary';

interface UseMediaActionsOptions {
  assets: MediaAsset[];
  dispatch: React.Dispatch<MediaAction>;
  currentUserId: string;
  currentUserName: string;
}

/** Format bytes to human-readable string. */
function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function useMediaActions({
  assets,
  dispatch,
  currentUserId,
  currentUserName,
}: UseMediaActionsOptions) {
  const { run, isSubmitting, error } = useOptimisticAction<MediaAction>(dispatch);
  const { addToast } = useToast();

  /**
   * Upload a file. Validates type and size, then creates a mock MediaAsset.
   * Returns the created asset on success, or null on failure.
   */
  const upload = useCallback(
    async (file: File): Promise<MediaAsset | null> => {
      // Validate type
      if (!ALLOWED_MEDIA_TYPES.includes(file.type as MediaAssetType)) {
        addToast({
          type: 'error',
          title: 'Invalid File Type',
          message: `Only ${ALLOWED_MEDIA_TYPES.map((t) => t.split('/')[1]).join(', ')} files are allowed.`,
        });
        return null;
      }

      // Validate size
      if (file.size > MAX_MEDIA_SIZE) {
        addToast({
          type: 'error',
          title: 'File Too Large',
          message: `Maximum file size is ${formatBytes(MAX_MEDIA_SIZE)}. Your file is ${formatBytes(file.size)}.`,
        });
        return null;
      }

      const now = new Date().toISOString();
      const mockUrl = URL.createObjectURL(file);

      const newAsset: MediaAsset = {
        id: `media_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        ownerId: currentUserId,
        ownerName: currentUserName,
        filename: file.name,
        url: mockUrl,
        size: file.size,
        type: file.type as MediaAssetType,
        alt: file.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '),
        createdAt: now,
      };

      const ok = await run({
        optimistic: { type: 'ADD_ASSET', asset: newAsset },
        rollback: { type: 'ROLLBACK', assets: [...assets] },
        toast: { title: 'Upload Complete', message: `${file.name} uploaded successfully` },
        errorToast: { title: 'Upload Failed', message: `Failed to upload ${file.name}` },
        apiOptions: { delay: 600 },
      });

      return ok ? newAsset : null;
    },
    [run, assets, currentUserId, currentUserName, addToast],
  );

  /**
   * Upload multiple files. Returns array of successfully uploaded assets.
   */
  const uploadMultiple = useCallback(
    async (files: File[]): Promise<MediaAsset[]> => {
      const results: MediaAsset[] = [];
      for (const file of files) {
        const asset = await upload(file);
        if (asset) results.push(asset);
      }
      return results;
    },
    [upload],
  );

  /**
   * Delete an asset. Only the owner can delete their own assets.
   */
  const deleteAsset = useCallback(
    async (assetId: string): Promise<boolean> => {
      const asset = assets.find((a) => a.id === assetId);
      if (!asset) return false;

      if (asset.ownerId !== currentUserId) {
        addToast({
          type: 'error',
          title: 'Unauthorized',
          message: 'You can only delete your own uploads.',
        });
        return false;
      }

      if (!confirm(`Delete "${asset.filename}"? This cannot be undone.`)) {
        return false;
      }

      return run({
        optimistic: { type: 'REMOVE_ASSET', assetId },
        rollback: { type: 'ROLLBACK', assets: [...assets] },
        toast: { title: 'Asset Deleted', message: `${asset.filename} has been removed` },
        errorToast: { title: 'Delete Failed', message: `Failed to delete ${asset.filename}` },
        apiOptions: { delay: 500 },
      });
    },
    [run, assets, currentUserId, addToast],
  );

  /**
   * Reuse an existing asset — returns its info for insertion into the editor.
   */
  const reuse = useCallback(
    (assetId: string): { url: string; alt: string } | null => {
      const asset = assets.find((a) => a.id === assetId);
      if (!asset) return null;
      return { url: asset.url, alt: asset.alt ?? asset.filename };
    },
    [assets],
  );

  return {
    upload,
    uploadMultiple,
    deleteAsset,
    reuse,
    isSubmitting,
    error,
  };
}
