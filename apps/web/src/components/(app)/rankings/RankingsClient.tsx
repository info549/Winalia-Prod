'use client';

import { useState, useTransition, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import { useDebounce } from '@/hooks/(shared)/useDebounce';
import StatCard from './StatCard';
import PlayerRow from './PlayerRow';
import TeamRow from './TeamRow';
import TimeFilterButton from './TimeFilterButton';
import RankingsTableSkeleton from './RankingsTableSkeleton';
import StatsSkeleton from './StatsSkeleton';
import EmptyLeaderboard from './EmptyLeaderboard';
import ErrorBanner from './ErrorBanner';
import MatchTypeSwitcher from './MatchTypeSwitcher';
import LeaderboardHeader from './LeaderboardHeader';
import YourRankingCard from './YourRankingCard';
import LeaderboardViewToggle from './LeaderboardViewToggle';
import SearchBar from './SearchBar';
import { fetchRankingsAction } from '@/app/(app)/rankings/actions';
import { getDivisionBadgeSrc } from '@/lib/(app)/rankings/utils';
import type { RankingsData, MatchType, LeaderboardView, TimeRange, Division } from '@/lib/(app)/rankings/types';
import type { UserRanking } from '@/lib/(app)/rankings/userRanking';

const timeFilters: TimeRange[] = ['This Season', 'This Week', 'This Day'];
const divisionFilters: Division[] = ['All Divisions', 'Elite', 'Diamond', 'Platinum', 'Gold', 'Silver', 'Bronze'];

type RankingsClientProps = {
  initialData: RankingsData;
  userRanking: UserRanking;
  weeklyChange: number;
};

export default function RankingsClient({ initialData, userRanking, weeklyChange }: RankingsClientProps) {
  const variants = useAccessibleVariants();
  const [isPending, startTransition] = useTransition();
  
  const [matchType, setMatchType] = useState<MatchType>('ranked');
  const [leaderboardView, setLeaderboardView] = useState<LeaderboardView>('players');
  const [activeTimeFilter, setActiveTimeFilter] = useState<TimeRange>('This Season');
  const [activeDivision, setActiveDivision] = useState<Division>('All Divisions');
  const [searchQuery, setSearchQuery] = useState('');
  const [offset, setOffset] = useState(0);
  
  const [data, setData] = useState<RankingsData>(initialData);
  const [error, setError] = useState<string | null>(null);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const debouncedSearch = useDebounce(searchQuery, 300);

  const showTeamLeaderboard = matchType === 'cash' && leaderboardView === 'teams';
  const statsCards = matchType === 'ranked' ? data.rankedStats : data.cashStats;

  // Filter data client-side for instant feedback, then fetch from server
  const filteredPlayers = useMemo(() => {
    const players = matchType === 'ranked' ? data.rankedPlayers : data.cashPlayers;
    return players.filter((player) => {
      const matchesSearch = player.username.toLowerCase().includes(debouncedSearch.toLowerCase());
      const matchesDivision = activeDivision === 'All Divisions' || player.division === activeDivision;
      return matchesSearch && matchesDivision;
    });
  }, [matchType, data.rankedPlayers, data.cashPlayers, debouncedSearch, activeDivision]);

  const filteredTeams = useMemo(() => {
    return data.cashTeams.filter(
      (team) =>
        team.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        team.tag.toLowerCase().includes(debouncedSearch.toLowerCase()),
    );
  }, [data.cashTeams, debouncedSearch]);

  const fetchData = async (resetOffset = false) => {
    const newOffset = resetOffset ? 0 : offset;
    
    startTransition(async () => {
      try {
        const response = await fetchRankingsAction({
          matchType,
          leaderboardView,
          timeRange: activeTimeFilter,
          division: activeDivision,
          search: debouncedSearch,
          limit: 20,
          offset: newOffset,
        });

        if (response.error || !response.data) {
          setError(response.error || 'Failed to fetch rankings');
          return;
        }

        setData(response.data);
        setError(null);
        if (resetOffset) setOffset(0);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unexpected error occurred');
      }
    });
  };

  const handleLoadMore = async () => {
    if (isLoadingMore || !data.hasMore) return;
    
    setIsLoadingMore(true);
    const newOffset = offset + 20;

    try {
      const response = await fetchRankingsAction({
        matchType,
        leaderboardView,
        timeRange: activeTimeFilter,
        division: activeDivision,
        search: debouncedSearch,
        limit: 20,
        offset: newOffset,
      });

      if (response.error || !response.data) {
        setError(response.error || 'Failed to load more');
        return;
      }

      // Append new data
      setData((prev) => ({
        ...response.data!,
        rankedPlayers: [...prev.rankedPlayers, ...response.data!.rankedPlayers],
        cashPlayers: [...prev.cashPlayers, ...response.data!.cashPlayers],
        cashTeams: [...prev.cashTeams, ...response.data!.cashTeams],
      }));
      setOffset(newOffset);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load more');
    } finally {
      setIsLoadingMore(false);
    }
  };

  const handleFilterChange = (filterType: 'matchType' | 'leaderboardView' | 'timeFilter' | 'division', value: any) => {
    if (filterType === 'matchType') setMatchType(value);
    if (filterType === 'leaderboardView') setLeaderboardView(value);
    if (filterType === 'timeFilter') setActiveTimeFilter(value);
    if (filterType === 'division') setActiveDivision(value);
    
    fetchData(true);
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={variants.fadeInUp(0)}
        className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
      >
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Rankings</h1>
          <p className="text-sm text-gray-600 dark:text-white/60">Track your progress and compete with the best players</p>
        </div>

        {matchType === 'cash' && (
          <LeaderboardViewToggle
            leaderboardView={leaderboardView}
            onViewChange={(view) => handleFilterChange('leaderboardView', view)}
          />
        )}
      </motion.div>

      {/* Error Banner */}
      {error && (
        <ErrorBanner message={error} onRetry={() => fetchData(true)} />
      )}

      {/* Stats Overview */}
      {isPending && offset === 0 ? (
        <StatsSkeleton />
      ) : (
        <motion.div
          initial="hidden"
          animate="visible"
          variants={variants.staggerContainer}
          className="grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {statsCards.map((stat, index) => (
            <StatCard
              key={stat.label}
              label={stat.label}
              value={stat.value}
              iconName={stat.iconName}
              gradient={stat.gradient}
              index={index}
            />
          ))}
        </motion.div>
      )}

      {/* Filters Section */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={variants.fadeInUp(4)}
        className="space-y-4"
      >
        {/* Time Filters & Search */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
            {timeFilters.map((filter) => (
              <TimeFilterButton
                key={filter}
                filter={filter}
                isActive={activeTimeFilter === filter}
                onClick={() => handleFilterChange('timeFilter', filter)}
              />
            ))}
          </div>

          <div className="flex gap-2">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder={showTeamLeaderboard ? 'Search teams...' : 'Search players...'}
            />
          </div>
        </div>
      </motion.div>

      {/* Leaderboard */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={variants.fadeInUp(6)}
        className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl dark:border-white/5 dark:bg-gradient-to-b dark:from-[#0d111f] dark:to-[#080c18]"
      >
        {/* Match Type Switcher */}
        <MatchTypeSwitcher
          matchType={matchType}
          onMatchTypeChange={(type) => handleFilterChange('matchType', type)}
        />

        {/* Table Header */}
        <LeaderboardHeader />

        {/* Column Headers */}
        <div className="grid grid-cols-12 gap-2 sm:gap-3 border-b border-gray-200 px-3 sm:px-6 py-3 text-xs font-medium text-gray-600 dark:border-white/5 dark:text-white/60">
          <div className="col-span-7 sm:col-span-5 md:col-span-5">
            {showTeamLeaderboard ? 'Team' : 'Player'}
          </div>
          {showTeamLeaderboard ? (
            <div className="col-span-2 hidden sm:block text-center">Members</div>
          ) : matchType === 'ranked' ? (
            <div className="col-span-2 hidden sm:block text-center">Division</div>
          ) : (
            <div className="col-span-2 hidden sm:block text-center">Game</div>
          )}
          <div className="col-span-3 text-center">
            {matchType === 'ranked' ? 'Elo' : 'Earnings'}
          </div>
          <div className="col-span-2 text-right sm:text-center">Win Rate</div>
        </div>

        {/* Leaderboard Rows */}
        {isPending && offset === 0 ? (
          <RankingsTableSkeleton rows={10} />
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={`${matchType}-${leaderboardView}`}
              variants={variants.staggerContainer}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="divide-y divide-gray-200 dark:divide-white/5"
            >
              {showTeamLeaderboard ? (
                filteredTeams.length > 0 ? (
                  filteredTeams.map((team) => (
                    <TeamRow key={`team-${team.rank}`} team={team} />
                  ))
                ) : (
                  <EmptyLeaderboard type="teams" hasSearch={!!debouncedSearch} />
                )
              ) : (
                filteredPlayers.length > 0 ? (
                  filteredPlayers.map((player) => (
                    <PlayerRow
                      key={player.rank}
                      player={{
                        rank: player.rank,
                        username: player.username,
                        avatar: player.avatar,
                        countryFlag: player.countryFlag,
                        country: player.country,
                        division: player.division,
                        winRate: player.winRate,
                        isPremium: player.isPremium,
                        game: 'game' in player ? player.game : undefined,
                        points: 'points' in player ? player.points : undefined,
                        earnings: 'earnings' in player ? player.earnings : undefined,
                      }}
                      isRankedMode={matchType === 'ranked'}
                      getDivisionBadgeSrc={getDivisionBadgeSrc}
                    />
                  ))
                ) : (
                  <EmptyLeaderboard type="players" hasSearch={!!debouncedSearch} />
                )
              )}
            </motion.div>
          </AnimatePresence>
        )}

        {/* Load More */}
        {data.hasMore && (showTeamLeaderboard ? filteredTeams.length > 0 : filteredPlayers.length > 0) && (
          <div className="border-t border-gray-200 p-4 text-center dark:border-white/5">
            <motion.button
              onClick={handleLoadMore}
              disabled={isLoadingMore}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-6 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed dark:border-white/10 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10"
            >
              {isLoadingMore ? 'Loading...' : 'Load More'}
              <ChevronDown className="h-4 w-4" />
            </motion.button>
          </div>
        )}
      </motion.div>

      {/* Your Ranking Card */}
      <YourRankingCard
        rank={userRanking.rank || 999}
        division={userRanking.division}
        elo={userRanking.points}
        weeklyChange={weeklyChange}
      />
    </div>
  );
}