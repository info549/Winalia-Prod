'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import { useDebounce } from '@/hooks/(shared)/useDebounce';
import { type TwitchStream } from '@/data/mocks/watchMocks';
import WatchHeader from './WatchHeader';
import WatchFilters from './WatchFilters';
import StreamsGrid from './StreamsGrid';

const GAME_MODE_FILTERS = ['All', 'Build', 'Zero Build', 'Box Fight', 'Zone Wars', 'Creative'] as const;
const RANK_FILTERS = ['All', 'Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Elite'] as const;

function formatViews(views: number): string {
  if (views >= 1000000) {
    return `${(views / 1000000).toFixed(1)}M`;
  }
  if (views >= 1000) {
    return `${(views / 1000).toFixed(1)}K`;
  }
  return views.toString();
}

type WatchClientProps = {
  streams: TwitchStream[];
  totalViewers?: number;
  liveCount?: number;
};

export default function WatchClient({ streams, totalViewers: initialTotalViewers, liveCount: initialLiveCount }: WatchClientProps) {
  const variants = useAccessibleVariants();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(() => searchParams.get('q') || '');
  const [gameModeFilter, setGameModeFilter] = useState<string>('All');
  const [rankFilter, setRankFilter] = useState<string>('All');
  const [isLoading, setIsLoading] = useState(true);

  const debouncedSearch = useDebounce(searchQuery, 300);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    if (debouncedSearch) params.set('q', debouncedSearch);
    if (gameModeFilter !== 'All') params.set('gameMode', gameModeFilter);
    if (rankFilter !== 'All') params.set('rank', rankFilter);

    const queryString = params.toString();
    router.replace(queryString ? `?${queryString}` : '/watch', { scroll: false });
  }, [debouncedSearch, gameModeFilter, rankFilter, router]);

  const filteredStreams = useMemo(() => {
    let result = [...streams];

    if (gameModeFilter !== 'All') {
      result = result.filter((s) => s.gameMode === gameModeFilter);
    }

    if (rankFilter !== 'All') {
      result = result.filter((s) => s.rankTier === rankFilter);
    }

    if (debouncedSearch.trim()) {
      const query = debouncedSearch.toLowerCase();
      result = result.filter(
        (s) =>
          s.title.toLowerCase().includes(query) ||
          s.streamer.displayName.toLowerCase().includes(query) ||
          s.gameMode.toLowerCase().includes(query)
      );
    }

    result.sort((a, b) => b.viewerCount - a.viewerCount);
    return result;
  }, [streams, gameModeFilter, rankFilter, debouncedSearch]);

  const totalViewers = initialTotalViewers ?? useMemo(() => streams.reduce((sum, s) => sum + s.viewerCount, 0), [streams]);
  const liveCount = initialLiveCount ?? filteredStreams.length;

  const handleClearFilters = () => {
    setSearchQuery('');
    setGameModeFilter('All');
    setRankFilter('All');
  };

  const hasActiveFilters = Boolean(debouncedSearch) || gameModeFilter !== 'All' || rankFilter !== 'All';

  return (
    <div className="space-y-6 sm:space-y-8">
      <WatchHeader
        liveCount={liveCount}
        totalViewers={totalViewers}
      />

      <WatchFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        gameModeFilter={gameModeFilter}
        onGameModeChange={setGameModeFilter}
        rankFilter={rankFilter}
        onRankChange={setRankFilter}
        gameModeOptions={GAME_MODE_FILTERS}
        rankOptions={RANK_FILTERS}
      />

      <StreamsGrid
        streams={filteredStreams}
        isLoading={isLoading}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={handleClearFilters}
      />
    </div>
  );
}