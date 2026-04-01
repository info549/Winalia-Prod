import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

interface FilterState {
  [key: string]: string;
}

interface UsePersistentFiltersOptions {
  syncToUrl?: boolean;
  storageKey?: string;
}

/**
 * Hook to persist filter state across modal interactions and navigation
 * @param key - Unique key for this filter set (e.g., 'users', 'deposits')
 * @param defaultState - Default filter values
 * @param options - Configuration options
 */
export function usePersistentFilters<T extends FilterState>(
  key: string,
  defaultState: T,
  options: UsePersistentFiltersOptions = {}
) {
  const { syncToUrl = false, storageKey } = options;
  const router = useRouter();
  const searchParams = useSearchParams();
  const localStorageKey = storageKey || `admin_filters_${key}`;

  // Initialize state from URL params or localStorage
  const getInitialState = useCallback((): T => {
    // Priority 1: URL search params (if syncToUrl is enabled)
    if (syncToUrl && searchParams) {
      const urlFilters: Partial<T> = {};
      let hasUrlParams = false;
      
      Object.keys(defaultState).forEach((filterKey) => {
        const value = searchParams.get(filterKey);
        if (value !== null) {
          urlFilters[filterKey as keyof T] = value as T[keyof T];
          hasUrlParams = true;
        }
      });
      
      if (hasUrlParams) {
        return { ...defaultState, ...urlFilters };
      }
    }

    // Priority 2: localStorage
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem(localStorageKey);
        if (stored) {
          const parsed = JSON.parse(stored);
          return { ...defaultState, ...parsed };
        }
      } catch (error) {
        console.error('Error reading filters from localStorage:', error);
      }
    }

    // Priority 3: default state
    return defaultState;
  }, [defaultState, localStorageKey, searchParams, syncToUrl]);

  const [filters, setFilters] = useState<T>(getInitialState);

  // Update localStorage when filters change
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(localStorageKey, JSON.stringify(filters));
      } catch (error) {
        console.error('Error saving filters to localStorage:', error);
      }
    }
  }, [filters, localStorageKey]);

  // Update URL when filters change (if syncToUrl is enabled)
  useEffect(() => {
    if (syncToUrl && router) {
      const params = new URLSearchParams();
      
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== defaultState[key as keyof T]) {
          params.set(key, String(value));
        }
      });

      const queryString = params.toString();
      const newUrl = queryString ? `?${queryString}` : window.location.pathname;
      
      // Only update if URL actually changed
      if (window.location.search !== (queryString ? `?${queryString}` : '')) {
        router.replace(newUrl, { scroll: false });
      }
    }
  }, [filters, defaultState, router, syncToUrl]);

  // Update a single filter
  const updateFilter = useCallback(<K extends keyof T>(key: K, value: T[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  // Update multiple filters at once
  const updateFilters = useCallback((updates: Partial<T>) => {
    setFilters((prev) => ({ ...prev, ...updates }));
  }, []);

  // Reset filters to default
  const resetFilters = useCallback(() => {
    setFilters(defaultState);
  }, [defaultState]);

  // Clear filters (empty strings for all)
  const clearFilters = useCallback(() => {
    const cleared = Object.keys(defaultState).reduce((acc, key) => {
      acc[key as keyof T] = '' as T[keyof T];
      return acc;
    }, {} as T);
    setFilters(cleared);
  }, [defaultState]);

  return {
    filters,
    updateFilter,
    updateFilters,
    resetFilters,
    clearFilters,
  };
}
