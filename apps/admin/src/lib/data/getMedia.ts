/**
 * Server helper — Media Assets
 * Single source of truth for media asset data fetching.
 */
import { mockMediaAssets } from '@/data/mockData';
import type { MediaAsset } from '@/types';

/** Returns all assets, or only those owned by `userId` when provided. */
export function getMediaAssets(userId?: string): MediaAsset[] {
  if (userId) {
    return mockMediaAssets.filter((a) => a.ownerId === userId);
  }
  return [...mockMediaAssets];
}

export function getMediaAssetById(id: string): MediaAsset | undefined {
  return mockMediaAssets.find((a) => a.id === id);
}