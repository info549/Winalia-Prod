'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  CheckCheck,
  ChevronRight,
  Crown,
  Loader2,
  Search,
  Users,
  X,
} from 'lucide-react';
import { useDropdown } from '@/context/DropdownContext';

const DROPDOWN_ID = 'search';

export type SearchResult = {
  id: string;
  username: string;
  displayName: string;
  avatar?: string;
  verified?: boolean;
  premium?: boolean;
};

export type SearchBarProps = {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
};

export function SearchBar({ isOpen: externalIsOpen, onToggle: externalOnToggle, onClose: externalOnClose }: SearchBarProps) {
  const searchRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const { isDropdownOpen, openDropdown, closeDropdown } = useDropdown();
  const isOpen = isDropdownOpen(DROPDOWN_ID);
  const onClose = closeDropdown;
  const onToggle = () => isOpen ? closeDropdown() : openDropdown(DROPDOWN_ID);

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [selectedResultIndex, setSelectedResultIndex] = useState(-1);

  // Debounced search function
  const performSearch = useCallback(async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      setSearchError(null);
      return;
    }

    // Abort previous request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    setSearchLoading(true);
    setSearchError(null);

    try {
      // TODO: Replace with actual API endpoint
      const response = await fetch(`/api/users?query=${encodeURIComponent(query)}`, {
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error('Failed to search users');
      }

      const data = await response.json();
      setSearchResults(data.users || []);
      setSelectedResultIndex(-1);
    } catch (error: any) {
      if (error.name !== 'AbortError') {
        setSearchError('Failed to search. Please try again.');
        setSearchResults([]);
      }
    } finally {
      if (!controller.signal.aborted) {
        setSearchLoading(false);
      }
    }
  }, []);

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      performSearch(searchQuery);
    }, 250);

    return () => clearTimeout(timer);
  }, [searchQuery, performSearch]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isOpen || searchResults.length === 0) return;

      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setSelectedResultIndex((prev) => (prev < searchResults.length - 1 ? prev + 1 : prev));
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setSelectedResultIndex((prev) => (prev > 0 ? prev - 1 : -1));
      } else if (event.key === 'Enter' && selectedResultIndex >= 0) {
        event.preventDefault();
        const result = searchResults[selectedResultIndex];
        window.location.href = `/profile/${result.username}`;
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
        setSearchResults([]);
        setSearchQuery('');
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, searchResults, selectedResultIndex, onClose]);

  const handleClearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
    onClose();
  };

  return (
    <div ref={searchRef} className="relative">
      <AnimatePresence mode="wait">
        {isOpen ? (
          <motion.div
            key="search-expanded"
            initial={{ width: 40, opacity: 0.8 }}
            animate={{ width: "min(280px, calc(100vw - 12rem))", opacity: 1 }}
            exit={{ width: 40, opacity: 0.8 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative flex h-8 items-center overflow-hidden rounded-full border border-winalia-violet/30 bg-white shadow-lg shadow-winalia-violet/10 dark:border-winalia-violet/40 dark:bg-[#0d1220] sm:h-10"
          >
            <Search className="ml-3 h-3.5 w-3.5 shrink-0 text-gray-400 dark:text-white/40 sm:ml-4 sm:h-4 sm:w-4" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search players by display name..."
              className="h-full flex-1 bg-transparent pr-3 text-xs text-gray-900 placeholder-gray-400 outline-none dark:text-white dark:placeholder-white/40 sm:text-sm"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && searchQuery.trim()) {
                  // TODO: Call Supabase search RPC or query
                  console.log('Search display name:', searchQuery);
                }
              }}
            />
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleClearSearch}
              className="mr-1.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-colors hover:bg-gray-200 dark:bg-white/10 dark:text-white/60 dark:hover:bg-white/20 sm:mr-2 sm:h-6 sm:w-6"
              aria-label="Close search"
            >
              <X className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            </motion.button>

            {/* Search Results Dropdown */}
            {searchQuery.trim() && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                data-dropdown-content
                data-dropdown-id={DROPDOWN_ID}
                className="absolute top-full right-0 mt-2 w-[calc(100vw-2rem)] sm:w-full sm:min-w-[320px] max-w-md overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#0d1220]"
              >
                {searchLoading ? (
                  <div className="flex items-center justify-center gap-2 p-4">
                    <Loader2 className="h-4 w-4 animate-spin text-winalia-violet" />
                    <span className="text-sm text-gray-600 dark:text-white/60">Searching...</span>
                  </div>
                ) : searchError ? (
                  <div className="p-4 text-center">
                    <AlertTriangle className="mx-auto h-8 w-8 text-red-500" />
                    <p className="mt-2 text-sm text-gray-600 dark:text-white/60">{searchError}</p>
                  </div>
                ) : searchResults.length === 0 ? (
                  <div className="p-4 text-center">
                    <Users className="mx-auto h-8 w-8 text-gray-400 dark:text-white/40" />
                    <p className="mt-2 text-sm text-gray-600 dark:text-white/60">No players found</p>
                    <p className="mt-1 text-xs text-gray-400 dark:text-white/40">Try a different search term</p>
                  </div>
                ) : (
                  <div className="max-h-80 overflow-y-auto">
                    {searchResults.slice(0, 5).map((result, index) => {
                      const isSelected = index === selectedResultIndex;
                      const initials = (result.displayName || result.username).slice(0, 2).toUpperCase();
                      
                      return (
                        <Link
                          key={result.id}
                          href={`/profile/${result.username}`}
                          onClick={handleClearSearch}
                          className={`flex items-center gap-3 border-b border-gray-100 p-3 transition-colors last:border-b-0 dark:border-white/5 ${
                            isSelected
                              ? 'bg-winalia-violet/10 dark:bg-winalia-violet/20'
                              : 'hover:bg-gray-50 dark:hover:bg-white/5'
                          }`}
                        >
                          <div className="relative flex-shrink-0">
                            {result.avatar ? (
                              <Image
                                src={result.avatar}
                                alt={result.username}
                                width={40}
                                height={40}
                                className="h-10 w-10 rounded-full object-cover"
                              />
                            ) : (
                              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-winalia-violet to-winalia-rose text-sm font-bold text-white">
                                {initials}
                              </div>
                            )}
                            {result.premium && (
                              <div className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 shadow-sm">
                                <Crown className="h-2.5 w-2.5 text-white" />
                              </div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="truncate text-sm font-semibold text-gray-900 dark:text-white">
                                {result.displayName}
                              </p>
                              {result.verified && (
                                <CheckCheck className="h-4 w-4 flex-shrink-0 text-winalia-violet" />
                              )}
                            </div>
                            <p className="text-xs text-gray-500 dark:text-white/50">@{result.username}</p>
                          </div>
                          <ChevronRight className="h-4 w-4 flex-shrink-0 text-gray-400 dark:text-white/40" />
                        </Link>
                      );
                    })}
                    {searchResults.length > 5 && (
                      <div className="border-t border-gray-200 bg-gray-50 p-3 text-center dark:border-white/10 dark:bg-white/5">
                        <Link
                          href={`/search?q=${encodeURIComponent(searchQuery)}`}
                          className="text-sm font-semibold text-winalia-violet transition-colors hover:text-winalia-rose"
                          onClick={handleClearSearch}
                        >
                          View all {searchResults.length} results →
                        </Link>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            )}
          </motion.div>
        ) : (
          <motion.button
            key="search-collapsed"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onToggle}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-gray-100 text-gray-600 transition hover:bg-gray-200 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 sm:h-10 sm:w-10"
            aria-label="Search"
          >
            <Search className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}