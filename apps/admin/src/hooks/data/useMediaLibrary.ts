import { useState, useMemo, useReducer, useEffect, useCallback } from 'react';
import { getMediaAssets } from '@/lib/data';
import { simulateApi } from '@/lib/mockApi';
import { apiDefaults } from '@/config/features';
import type { MediaAsset } from '@/types';

// ── Reducer ──────────────────────────────────────────────────────────

export type MediaAction =
  | { type: 'ADD_ASSET'; asset: MediaAsset }
  | { type: 'REMOVE_ASSET'; assetId: string }
  | { type: 'ROLLBACK'; assets: MediaAsset[] };

function mediaReducer(state: MediaAsset[], action: MediaAction): MediaAsset[] {
  switch (action.type) {
    case 'ADD_ASSET':
      return [action.asset, ...state];
    case 'REMOVE_ASSET':
      return state.filter((a) => a.id !== action.assetId);
    case 'ROLLBACK':
      return action.assets;
    default:
      return state;
  }
}

// ── Hook ─────────────────────────────────────────────────────────────

export type MediaSortKey = 'newest' | 'oldest' | 'name' | 'size';
export type MediaTab = 'my' | 'all';

interface UseMediaLibraryOptions {
  /** Current user ID — used to fetch "My Uploads" tab. */
  currentUserId: string;
  /** Search query for filename/alt filtering. */
  searchQuery?: string;
  /** Sort key. */
  sortBy?: MediaSortKey;
  /** Active tab. */
  tab?: MediaTab;
}

const PAGE_SIZE = 12;

export function useMediaLibrary(options: UseMediaLibraryOptions) {
  const {
    currentUserId,
    searchQuery = '',
    sortBy = 'newest',
    tab = 'my',
  } = options;

  // Load all assets once; the tab filter is applied in useMemo
  const allAssets = getMediaAssets();
  const [assets, dispatch] = useReducer(mediaReducer, allAssets);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  const refetch = useCallback(async () => {
    setLoading(true);
    const result = await simulateApi({ delay: apiDefaults.mockDelay });
    if (!result.success) {
      console.error('Failed to load media assets');
    }
    setLoading(false);
  }, []);

  useEffect(() => { refetch(); }, [refetch]);

  // Filter + sort
  const filteredAssets = useMemo(() => {
    let list = tab === 'my'
      ? assets.filter((a) => a.ownerId === currentUserId)
      : assets;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (a) =>
          a.filename.toLowerCase().includes(q) ||
          (a.alt?.toLowerCase().includes(q) ?? false),
      );
    }

    switch (sortBy) {
      case 'newest':
        list = [...list].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'oldest':
        list = [...list].sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
        break;
      case 'name':
        list = [...list].sort((a, b) => a.filename.localeCompare(b.filename));
        break;
      case 'size':
        list = [...list].sort((a, b) => b.size - a.size);
        break;
    }

    return list;
  }, [assets, tab, currentUserId, searchQuery, sortBy]);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filteredAssets.length / PAGE_SIZE));
  const paginatedAssets = useMemo(
    () => filteredAssets.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [filteredAssets, page],
  );

  // Reset page on filter change
  useEffect(() => { setPage(1); }, [searchQuery, sortBy, tab]);

  return {
    assets,
    filteredAssets,
    paginatedAssets,
    dispatch,
    loading,
    page,
    setPage,
    totalPages,
    pageSize: PAGE_SIZE,
    refetch,
  };
}
